/**
 * src/data/videoLanguagesData.ts
 * Unified video language and subtitle tracks metadata for Nuhavi Health.
 * Provides accurate mappings for the 11 supported explainer video languages.
 */

import fs from 'node:fs';
import path from 'node:path';

export interface VideoLanguageInfo {
  code: string;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_VIDEO_LANGUAGES: Record<string, VideoLanguageInfo> = {
  en: { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr' },
  hi: { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', dir: 'ltr' },
  bn: { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা', dir: 'ltr' },
  ar: { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl' },
  fr: { code: 'fr', label: 'French', nativeLabel: 'Français', dir: 'ltr' },
  es: { code: 'es', label: 'Spanish', nativeLabel: 'Español', dir: 'ltr' },
  pt: { code: 'pt', label: 'Portuguese', nativeLabel: 'Português', dir: 'ltr' },
  ru: { code: 'ru', label: 'Russian', nativeLabel: 'Русский', dir: 'ltr' },
  sw: { code: 'sw', label: 'Swahili', nativeLabel: 'Kiswahili', dir: 'ltr' },
  uz: { code: 'uz', label: 'Uzbek', nativeLabel: "O'zbek", dir: 'ltr' },
  so: { code: 'so', label: 'Somali', nativeLabel: 'Soomaali', dir: 'ltr' },
};

export interface VideoSubtitleTrack {
  code: string;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
  src: string;
  isDefault?: boolean;
  dubbedVideoSrc?: string;
  audioSrc?: string;
  hasAudio?: boolean;
}

const ALL_11_LANGS = ['en', 'hi', 'bn', 'ar', 'fr', 'es', 'pt', 'ru', 'sw', 'uz', 'so'];

// Available subtitle languages extracted from user-supplied caption archives
export const TOPIC_SUBTITLE_LANGUAGES: Record<string, string[]> = {
  'cabg': ALL_11_LANGS,
  'angioplasty-stenting': ALL_11_LANGS,
  'car-t-cell-therapy': ALL_11_LANGS,
  'chemo-radiation': ALL_11_LANGS,
  'deep-brain-stimulation': ALL_11_LANGS,
  'knee-hip-replacement': ALL_11_LANGS,
  'mis-spine': ALL_11_LANGS,
  'ivf-embryo-transfer': ALL_11_LANGS,
  'bone-marrow-transplant': ALL_11_LANGS,
  'kidney-transplant': ALL_11_LANGS,
  'liver-transplant': ALL_11_LANGS,
  'weight-loss-surgery': ALL_11_LANGS,
  'hair-transplant': ALL_11_LANGS,
  'dental-implants': ALL_11_LANGS,
  'cosmetic-surgery': ALL_11_LANGS,
  'laparoscopic-surgery': ALL_11_LANGS,
  'ayush-wellness': ALL_11_LANGS,
};

// Map script IDs directly to topic keys
const SCRIPT_ID_TO_TOPIC: Record<string, string> = {
  'script-01': 'cabg',
  'script-02': 'angioplasty-stenting',
  'script-03': 'car-t-cell-therapy',
  'script-04': 'chemo-radiation',
  'script-05': 'deep-brain-stimulation',
  'script-06': 'knee-hip-replacement',
  'script-07': 'mis-spine',
  'script-08': 'ivf-embryo-transfer',
  'script-09': 'bone-marrow-transplant',
  'script-10': 'kidney-transplant',
  'script-11': 'liver-transplant',
  'script-12': 'weight-loss-surgery',
  'script-13': 'hair-transplant',
  'script-14': 'dental-implants',
  'script-15': 'cosmetic-surgery',
  'script-16': 'laparoscopic-surgery',
  'script-17': 'ayush-wellness',
};

/**
 * Maps a videoSrc string, script id, or topic keyword to its normalized subtitle topic key
 */
export function resolveTopicKeyFromVideoSrc(videoSrcOrTopic?: string): string {
  if (!videoSrcOrTopic) return 'cabg';
  const s = videoSrcOrTopic.toLowerCase().trim();

  // 1. Direct script ID match
  if (SCRIPT_ID_TO_TOPIC[s]) {
    return SCRIPT_ID_TO_TOPIC[s];
  }

  // 2. Direct topic key match
  if (TOPIC_SUBTITLE_LANGUAGES[s]) {
    return s;
  }

  // 3. Substring matching for video file paths and keywords
  if (s.includes('heart-bypass') || s.includes('cabg')) return 'cabg';
  if (s.includes('angioplasty')) return 'angioplasty-stenting';
  if (s.includes('car-t')) return 'car-t-cell-therapy';
  if (s.includes('chemo') || s.includes('radiation')) return 'chemo-radiation';
  if (s.includes('deep-brain') || s.includes('dbs')) return 'deep-brain-stimulation';
  if (s.includes('knee-hip') || s.includes('orthopedics')) return 'knee-hip-replacement';
  if (s.includes('spine') || s.includes('mis-spine')) return 'mis-spine';
  if (s.includes('ivf') || s.includes('embryo')) return 'ivf-embryo-transfer';
  if (s.includes('bone-marrow') || s.includes('bmt')) return 'bone-marrow-transplant';
  if (s.includes('kidney')) return 'kidney-transplant';
  if (s.includes('liver')) return 'liver-transplant';
  if (s.includes('weight-loss') || s.includes('bariatric')) return 'weight-loss-surgery';
  if (s.includes('hair') || s.includes('fue')) return 'hair-transplant';
  if (s.includes('dental')) return 'dental-implants';
  if (s.includes('cosmetic') || s.includes('plastic')) return 'cosmetic-surgery';
  if (s.includes('laparoscopic')) return 'laparoscopic-surgery';
  if (s.includes('ayush')) return 'ayush-wellness';

  return 'cabg';
}

/**
 * Returns available subtitle tracks for a given topic or videoSrc
 */
export function getAvailableSubtitleTracks(videoSrcOrTopicKey?: string): VideoSubtitleTrack[] {
  const topicKey = resolveTopicKeyFromVideoSrc(videoSrcOrTopicKey);
  const langCodes = TOPIC_SUBTITLE_LANGUAGES[topicKey] || ALL_11_LANGS;

  const tracks: VideoSubtitleTrack[] = [];

  for (const code of langCodes) {
    const info = SUPPORTED_VIDEO_LANGUAGES[code] || {
      code,
      label: code.toUpperCase(),
      nativeLabel: code.toUpperCase(),
      dir: 'ltr' as const,
    };

    let relativeSubPath = `/subtitles/${topicKey}/${info.code}.vtt`;
    let diskSubPath = path.join(process.cwd(), 'public', 'subtitles', topicKey, `${info.code}.vtt`);

    // Fallback check for /videos/cap-<topic>-<lang>.vtt
    if (!fs.existsSync(diskSubPath)) {
      const altRel = `/videos/cap-${topicKey}-${info.code}.vtt`;
      const altDisk = path.join(process.cwd(), 'public', 'videos', `cap-${topicKey}-${info.code}.vtt`);
      if (fs.existsSync(altDisk)) {
        relativeSubPath = altRel;
        diskSubPath = altDisk;
      }
    }

    // Verify actual subtitle file exists on disk to ensure no missing files are shown
    if (fs.existsSync(diskSubPath)) {
      let dubbedVideoSrc: string | undefined = undefined;
      let audioSrc: string | undefined = undefined;

      // Check for dubbed video MP4
      const possibleDubbed = [
        `/videos/${topicKey}-${info.code}.mp4`,
        `/videos/${topicKey}_${info.code}.mp4`,
        `/videos/nuhavi-${topicKey}-${info.code}.mp4`,
      ];
      for (const relDub of possibleDubbed) {
        const diskDub = path.join(process.cwd(), 'public', relDub.replace(/^\//, '').replace(/\//g, path.sep));
        if (fs.existsSync(diskDub)) {
          dubbedVideoSrc = relDub;
          break;
        }
      }

      // Check for translated audio narration file
      const audioExts = ['mp3', 'wav', 'm4a', 'aac', 'ogg'];
      for (const ext of audioExts) {
        const relAudio = `/audio/${topicKey}/${info.code}.${ext}`;
        const diskAudio = path.join(process.cwd(), 'public', 'audio', topicKey, `${info.code}.${ext}`);
        if (fs.existsSync(diskAudio)) {
          audioSrc = relAudio;
          break;
        }
      }

      const hasAudio = info.code === 'en' || Boolean(dubbedVideoSrc) || Boolean(audioSrc);

      tracks.push({
        code: info.code,
        label: info.label,
        nativeLabel: info.nativeLabel,
        dir: info.dir,
        src: relativeSubPath,
        isDefault: info.code === 'en',
        dubbedVideoSrc,
        audioSrc,
        hasAudio,
      });
    }
  }

  return tracks;
}
