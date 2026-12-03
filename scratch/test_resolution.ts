import { explainerScriptsList } from './src/data/explainerScripts';
import { resolveTopicKeyFromVideoSrc, getAvailableSubtitleTracks } from './src/data/videoLanguagesData';
import fs from 'fs';
import path from 'fs';

for (const script of explainerScriptsList) {
  const resolvedFromId = resolveTopicKeyFromVideoSrc(script.id);
  const resolvedFromSrc = resolveTopicKeyFromVideoSrc(script.videoSrc);
  console.log(`Script ${script.id}: fromId='${resolvedFromId}', fromSrc='${resolvedFromSrc}'`);
  if (resolvedFromId !== resolvedFromSrc) {
    console.error(`MISMATCH for ${script.id}!`);
  }
}
