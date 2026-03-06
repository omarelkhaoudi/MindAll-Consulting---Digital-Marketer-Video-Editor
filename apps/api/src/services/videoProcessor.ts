import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import fs from 'fs';
import { Platform, PLATFORM_SPECS } from '@mindall/shared';
import { prisma } from '../lib/prisma';

// Ensure exports directory exists
const exportsDir = path.join(process.cwd(), 'exports');
const tempDir = path.join(process.cwd(), 'temp');
if (!fs.existsSync(exportsDir)) {
  fs.mkdirSync(exportsDir, { recursive: true });
}
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

interface VideoMetadata {
  width: number;
  height: number;
  duration: number;
  fps: number;
}

/**
 * Get video metadata using ffprobe
 */
async function getVideoMetadata(videoPath: string): Promise<VideoMetadata> {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(videoPath, (err, metadata) => {
      if (err) {
        reject(err);
        return;
      }

      const videoStream = metadata.streams.find((s) => s.codec_type === 'video');
      if (!videoStream) {
        reject(new Error('No video stream found'));
        return;
      }

      resolve({
        width: videoStream.width || 1920,
        height: videoStream.height || 1080,
        duration: metadata.format.duration || 0,
        fps: eval(videoStream.r_frame_rate || '30/1') || 30,
      });
    });
  });
}

/**
 * Get font file path based on OS and font family
 */
function getFontPath(fontFamily: string): string | null {
  const os = process.platform;
  const fontName = fontFamily.replace(/\s+/g, '');
  
  if (os === 'win32') {
    // Windows font paths
    const windowsFonts = [
      `C:/Windows/Fonts/${fontName}.ttf`,
      `C:/Windows/Fonts/${fontName}.TTF`,
      `C:/Windows/Fonts/arial.ttf`,
      `C:/Windows/Fonts/Arial.ttf`,
    ];
    
    for (const fontPath of windowsFonts) {
      if (fs.existsSync(fontPath)) {
        return fontPath.replace(/\\/g, '/');
      }
    }
  } else if (os === 'darwin') {
    // macOS font paths
    const macFonts = [
      `/System/Library/Fonts/Supplemental/${fontName}.ttc`,
      `/Library/Fonts/${fontName}.ttf`,
      `~/Library/Fonts/${fontName}.ttf`,
    ];
    
    for (const fontPath of macFonts) {
      const expandedPath = fontPath.startsWith('~') 
        ? path.join(process.env.HOME || '', fontPath.slice(1))
        : fontPath;
      if (fs.existsSync(expandedPath)) {
        return expandedPath;
      }
    }
  } else {
    // Linux font paths
    const linuxFonts = [
      `/usr/share/fonts/truetype/${fontName.toLowerCase()}.ttf`,
      `/usr/share/fonts/TTF/${fontName}.ttf`,
      `~/.fonts/${fontName}.ttf`,
    ];
    
    for (const fontPath of linuxFonts) {
      const expandedPath = fontPath.startsWith('~')
        ? path.join(process.env.HOME || '', fontPath.slice(1))
        : fontPath;
      if (fs.existsSync(expandedPath)) {
        return expandedPath;
      }
    }
  }
  
  return null; // Fallback to default font
}

/**
 * Build FFmpeg filter for motion design elements (subtitles, titles, etc.)
 */
function buildMotionDesignFilter(
  elements: Array<{
    type: string;
    content: string;
    positionX: number;
    positionY: number;
    fontSize?: number | null;
    color?: string | null;
    fontFamily?: string | null;
    opacity?: number | null;
    startTime: number;
    duration: number;
  }>,
  videoWidth: number,
  videoHeight: number,
  segmentStartTime: number
): string {
  const drawTextFilters: string[] = [];

  elements.forEach((element) => {
    // Only process text-based elements (title, subtitle)
    if (element.type !== 'title' && element.type !== 'subtitle') {
      return;
    }

    const x = (element.positionX / 100) * videoWidth;
    const y = (element.positionY / 100) * videoHeight;
    const fontSize = element.fontSize || 48;
    const color = element.color || '#FFFFFF';
    const fontFamily = element.fontFamily || 'Arial';
    const opacity = element.opacity !== null && element.opacity !== undefined ? element.opacity : 1.0;
    
    // Calculate absolute time (segment start + element start time)
    const absStartTime = segmentStartTime + element.startTime;
    const absEndTime = absStartTime + element.duration;

    // Escape special characters in text for FFmpeg
    const escapedText = element.content
      .replace(/\\/g, '\\\\')
      .replace(/:/g, '\\:')
      .replace(/'/g, "\\'")
      .replace(/\[/g, '\\[')
      .replace(/\]/g, '\\]')
      .replace(/,/g, '\\,');

    // Get font path
    const fontPath = getFontPath(fontFamily);
    const fontFileParam = fontPath 
      ? `:fontfile='${fontPath.replace(/\\/g, '/').replace(/'/g, "\\'")}'`
      : '';

    // Convert hex color to RGB for FFmpeg (format: 0xRRGGBB)
    const hexColor = color.replace('#', '');
    const r = parseInt(hexColor.substring(0, 2), 16);
    const g = parseInt(hexColor.substring(2, 4), 16);
    const b = parseInt(hexColor.substring(4, 6), 16);
    const fontColor = `0x${b.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${r.toString(16).padStart(2, '0')}`;

    // Build drawtext filter
    // Note: FFmpeg uses BGR color format, not RGB
    const filter = `drawtext=text='${escapedText}'${fontFileParam}:fontsize=${fontSize}:fontcolor=${fontColor}@${opacity}:x=${Math.round(x)}:y=${Math.round(y)}:enable='between(t,${absStartTime.toFixed(2)},${absEndTime.toFixed(2)})'`;

    drawTextFilters.push(filter);
  });

  return drawTextFilters.length > 0 ? drawTextFilters.join(',') : '';
}

/**
 * Process a single video segment with motion design
 */
async function processSegment(
  inputPath: string,
  segmentStartTime: number,
  segmentEndTime: number,
  motionElements: Array<{
    type: string;
    content: string;
    positionX: number;
    positionY: number;
    fontSize?: number | null;
    color?: string | null;
    fontFamily?: string | null;
    opacity?: number | null;
    startTime: number;
    duration: number;
  }>,
  outputPath: string,
  targetWidth: number,
  targetHeight: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const duration = segmentEndTime - segmentStartTime;
    
    // Get video metadata
    getVideoMetadata(inputPath)
      .then((metadata) => {
        const command = ffmpeg(inputPath)
          .seekInput(segmentStartTime)
          .duration(duration)
          .videoCodec('libx264')
          .audioCodec('aac')
          .size(`${targetWidth}x${targetHeight}`)
          .outputOptions([
            '-preset medium',
            '-crf 23',
            '-pix_fmt yuv420p',
          ]);

        // Add motion design filters if there are elements
        if (motionElements.length > 0) {
          const filter = buildMotionDesignFilter(
            motionElements,
            targetWidth,
            targetHeight,
            0 // Relative to segment start
          );
          if (filter) {
            command.videoFilters(filter);
          }
        }

        command
          .output(outputPath)
          .on('start', (commandLine) => {
            console.log(`FFmpeg command: ${commandLine}`);
          })
          .on('progress', (progress) => {
            console.log(`Processing: ${Math.round(progress.percent || 0)}%`);
          })
          .on('end', () => {
            resolve(outputPath);
          })
          .on('error', (err) => {
            console.error(`FFmpeg error processing segment (${segmentStartTime}s-${segmentEndTime}s):`, err.message || err);
            reject(new Error(`FFmpeg processing failed: ${err.message || 'Unknown error'}`));
          })
          .run();
      })
      .catch(reject);
  });
}

/**
 * Concatenate multiple video segments
 */
async function concatenateSegments(
  segmentPaths: string[],
  outputPath: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (segmentPaths.length === 0) {
      reject(new Error('No segments to concatenate'));
      return;
    }

    if (segmentPaths.length === 1) {
      // Just copy the single segment
      fs.copyFileSync(segmentPaths[0], outputPath);
      resolve(outputPath);
      return;
    }

    // Create concat file for FFmpeg
    const concatFile = path.join(tempDir, `concat-${Date.now()}.txt`);
    const concatContent = segmentPaths
      .map((p) => `file '${p.replace(/\\/g, '/')}'`)
      .join('\n');
    
    fs.writeFileSync(concatFile, concatContent);

    ffmpeg()
      .input(concatFile)
      .inputOptions(['-f', 'concat', '-safe', '0'])
      .videoCodec('copy')
      .audioCodec('copy')
      .output(outputPath)
      .on('end', () => {
        // Clean up concat file
        fs.unlinkSync(concatFile);
        resolve(outputPath);
      })
      .on('error', (err) => {
        // Clean up concat file
        if (fs.existsSync(concatFile)) {
          fs.unlinkSync(concatFile);
        }
        console.error('FFmpeg concatenation error:', err.message || err);
        reject(new Error(`Video concatenation failed: ${err.message || 'Unknown error'}`));
      })
      .run();
  });
}

/**
 * Export video for a specific platform
 */
export async function exportVideo(
  jobId: string,
  projectId: string,
  platform: Platform
): Promise<string> {
  const specs = PLATFORM_SPECS[platform];
  const outputPath = path.join(exportsDir, `${jobId}-${platform}.mp4`);

  try {
    console.log(`Starting export for job ${jobId}, project ${projectId}, platform ${platform}`);

    // 1. Fetch project data from database
    const project = await prisma.videoProject.findUnique({
      where: { id: projectId },
      include: {
        segments: {
          orderBy: { order: 'asc' },
          include: {
            motionElements: true,
          },
        },
        motionElements: true,
      },
    });

    if (!project) {
      throw new Error(`Project ${projectId} not found`);
    }

    // 2. Verify source video exists
    const sourceVideoPath = path.join(process.cwd(), project.sourceVideoUrl.replace(/^\//, ''));
    if (!fs.existsSync(sourceVideoPath)) {
      throw new Error(`Source video not found: ${sourceVideoPath}`);
    }

    // 3. Get video metadata
    const metadata = await getVideoMetadata(sourceVideoPath);
    console.log(`Video metadata: ${metadata.width}x${metadata.height}, ${metadata.duration}s`);

    // 4. Process segments
    const segmentOutputs: string[] = [];
    
    if (project.segments.length === 0) {
      // No segments defined, export entire video
      console.log('No segments defined, exporting entire video');
      
      const tempOutput = path.join(tempDir, `segment-${jobId}-full.mp4`);
      await processSegment(
        sourceVideoPath,
        0,
        Math.min(metadata.duration, specs.maxDuration),
        project.motionElements.map((e) => ({
          type: e.type,
          content: e.content,
          positionX: e.positionX,
          positionY: e.positionY,
          fontSize: e.fontSize,
          color: e.color,
          fontFamily: e.fontFamily,
          opacity: e.opacity,
          startTime: e.startTime,
          duration: e.duration,
        })),
        tempOutput,
        specs.resolution.width,
        specs.resolution.height
      );
      segmentOutputs.push(tempOutput);
    } else {
      // Process each segment
      for (let i = 0; i < project.segments.length; i++) {
        const segment = project.segments[i];
        const segmentDuration = segment.endTime - segment.startTime;
        
        // Skip if segment exceeds max duration
        if (segmentDuration > specs.maxDuration) {
          console.warn(`Segment ${i} duration (${segmentDuration}s) exceeds max duration (${specs.maxDuration}s), skipping`);
          continue;
        }

        console.log(`Processing segment ${i + 1}/${project.segments.length}: ${segment.startTime}s - ${segment.endTime}s`);

        const tempOutput = path.join(tempDir, `segment-${jobId}-${i}.mp4`);
        
        await processSegment(
          sourceVideoPath,
          segment.startTime,
          segment.endTime,
          segment.motionElements.map((e) => ({
            type: e.type,
            content: e.content,
            positionX: e.positionX,
            positionY: e.positionY,
            fontSize: e.fontSize,
            color: e.color,
            fontFamily: e.fontFamily,
            opacity: e.opacity,
            startTime: e.startTime,
            duration: e.duration,
          })),
          tempOutput,
          specs.resolution.width,
          specs.resolution.height
        );
        
        segmentOutputs.push(tempOutput);
      }
    }

    // 5. Concatenate segments if multiple
    if (segmentOutputs.length === 0) {
      throw new Error('No segments to export');
    }

    if (segmentOutputs.length === 1) {
      // Just copy the single segment to output
      fs.copyFileSync(segmentOutputs[0], outputPath);
    } else {
      // Concatenate multiple segments
      console.log(`Concatenating ${segmentOutputs.length} segments`);
      await concatenateSegments(segmentOutputs, outputPath);
    }

    // 6. Clean up temporary files
    segmentOutputs.forEach((file) => {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
      }
    });

    console.log(`Export completed: ${outputPath}`);
    return `/exports/${path.basename(outputPath)}`;
  } catch (error) {
    // Clean up any temporary files on error
    try {
      const tempFiles = fs.readdirSync(tempDir).filter((f) => f.includes(jobId));
      tempFiles.forEach((file) => {
        const filePath = path.join(tempDir, file);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      });
    } catch (cleanupError) {
      console.error('Error cleaning up temp files:', cleanupError);
    }

    const errorMessage = error instanceof Error ? error.message : 'Unknown error during export';
    console.error(`Export error for job ${jobId}:`, errorMessage);
    throw new Error(`Video export failed: ${errorMessage}`);
  }
}

export function getVideoDuration(videoPath: string): Promise<number> {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(videoPath)) {
      reject(new Error(`Video file not found: ${videoPath}`));
      return;
    }

    ffmpeg.ffprobe(videoPath, (err, metadata) => {
      if (err) {
        console.error(`Error getting video duration for ${videoPath}:`, err.message || err);
        reject(new Error(`Failed to get video duration: ${err.message || 'Unknown error'}`));
        return;
      }
      const duration = metadata.format?.duration || 0;
      if (duration === 0) {
        reject(new Error('Video duration is 0 or could not be determined'));
        return;
      }
      resolve(duration);
    });
  });
}

export function extractSegment(
  inputPath: string,
  outputPath: string,
  startTime: number,
  duration: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(inputPath)) {
      reject(new Error(`Input video not found: ${inputPath}`));
      return;
    }

    if (duration <= 0) {
      reject(new Error('Segment duration must be greater than 0'));
      return;
    }

    ffmpeg(inputPath)
      .seekInput(startTime)
      .duration(duration)
      .output(outputPath)
      .on('start', (commandLine) => {
        console.log(`Extracting segment: ${commandLine}`);
      })
      .on('end', () => {
        console.log(`Segment extracted: ${outputPath}`);
        resolve(outputPath);
      })
      .on('error', (err) => {
        console.error(`Error extracting segment:`, err.message || err);
        reject(new Error(`Segment extraction failed: ${err.message || 'Unknown error'}`));
      })
      .run();
  });
}
