importScripts('/lame.all.js');
self.onmessage = ({data}) => {
  try {
    const {left, right, sampleRate, bitrate} = data;
    if (!self.lamejs?.Mp3Encoder) throw Error('MP3 encoder did not load.');
    const channels = right ? 2 : 1;
    const encoder = new lamejs.Mp3Encoder(channels, sampleRate, bitrate);
    const chunks = [];
    const block = 1152;
    for (let i = 0; i < left.length; i += block) {
      const l = left.subarray(i, i + block);
      const r = right?.subarray(i, i + block);
      const part = channels === 2 ? encoder.encodeBuffer(l, r) : encoder.encodeBuffer(l);
      if (part.length) chunks.push(part);
      if (i % (block * 128) === 0) self.postMessage({progress: Math.min(99, Math.round(i / left.length * 100))});
    }
    const end = encoder.flush();
    if (end.length) chunks.push(end);
    const size = chunks.reduce((n, c) => n + c.length, 0);
    const output = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
    self.postMessage({done: true, buffer: output.buffer}, [output.buffer]);
  } catch (error) {
    self.postMessage({error: error?.message || 'MP3 conversion failed.'});
  }
};
