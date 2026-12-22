# text-chunker-lite

Split text into overlapping chunks for RAG and embeddings, on paragraph, sentence and word boundaries. Zero dependencies.

Zero dependencies. ESM, with TypeScript types. Node 18+.

```sh
npm install text-chunker-lite
```

## Usage

```js
import chunk, { chunkWithMeta } from "text-chunker-lite";

chunk(longText, { size: 1000, overlap: 100 });          // string[]
chunkWithMeta(longText, { size: 800, overlap: 80 });    // [{ text, index, start, end }]
chunk(text, { size: 512, length: (s) => countTokens(s) }); // measure in tokens instead of characters
```

## License

MIT, by Ahmad Hassan Khan (Hassan AI Labs).
