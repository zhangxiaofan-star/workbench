/* STEP 解析 Worker：在后台线程跑 occt WASM，主线程保持可交互。
   协议：{ id, buffer(ArrayBuffer), wasmUrl } →
         { id, ok, result }（result 内的 typed array 以 transfer 方式回传） */
self.onmessage = async function (ev) {
  const data = ev.data || {};
  const id = data.id;
  try {
    if (!self.__occt) {
      if (typeof self.occtimportjs === 'undefined') importScripts('occt-import-js.js');
      self.__occt = await self.occtimportjs({
        locateFile: function () { return data.wasmUrl; }
      });
    }
    const bytes = new Uint8Array(data.buffer);
    const result = self.__occt.ReadStepFile(bytes, null);
    const transfers = [];
    for (const m of (result && result.meshes) || []) {
      const attrs = (m && m.attributes) || {};
      const lists = [
        attrs.position && attrs.position.array,
        attrs.normal && attrs.normal.array,
        m && m.index && m.index.array,
      ];
      for (const a of lists) {
        if (a && a.buffer && transfers.indexOf(a.buffer) === -1) transfers.push(a.buffer);
      }
    }
    self.postMessage({ id: id, ok: true, result: result }, transfers);
  } catch (err) {
    self.postMessage({ id: id, ok: false, error: String((err && err.message) || err) });
  }
};
