// client/src/lib/second-tool-catalog.ts
import {
  AlignLeft,
  AudioLines,
  BookOpen,
  Brush,
  CheckCircle2,
  Columns2,
  Copy,
  Crop,
  FileImage,
  KeyRound,
  FileText,
  Film,
  FlipHorizontal,
  Grid2X2,
  Image,
  Info,
  ListOrdered,
  Maximize2,
  Palette,
  Play,
  RotateCw,
  Scissors,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Stamp,
  Table2,
  TextCursorInput,
  Video,
  VolumeX,
  WandSparkles
} from "lucide-react";

// client/src/lib/second-tool-manifest.json
var second_tool_manifest_default = {
  groups: [
    {
      slug: "documents",
      title: { en: "PDF & document converters", ar: "\u0645\u062D\u0648\u0644\u0627\u062A PDF \u0648\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A" },
      description: { en: "Convert and organize PDFs, Word files, and office documents directly in your browser.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641\u0627\u062A PDF \u0648Word \u0648\u0646\u0638\u0651\u0645\u0647\u0627 \u0645\u0628\u0627\u0634\u0631\u0629\u064B \u062F\u0627\u062E\u0644 \u0645\u062A\u0635\u0641\u062D\u0643." },
      intro: { en: "A focused set of local document utilities for extracting text, organizing pages, editing metadata, and converting common office formats.", ar: "\u0645\u062C\u0645\u0648\u0639\u0629 \u0639\u0645\u0644\u064A\u0629 \u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0645\u062D\u0644\u064A\u064B\u0627: \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0646\u0635\u060C \u0648\u062A\u0646\u0638\u064A\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A\u060C \u0648\u062A\u062D\u0631\u064A\u0631 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0648\u062A\u062D\u0648\u064A\u0644 \u0635\u064A\u063A Office \u0627\u0644\u0634\u0627\u0626\u0639\u0629." }
    },
    {
      slug: "spreadsheets",
      title: { en: "Excel, CSV & spreadsheet tools", ar: "\u0623\u062F\u0648\u0627\u062A Excel \u0648CSV \u0648\u0627\u0644\u062C\u062F\u0627\u0648\u0644" },
      description: { en: "Convert and clean Excel, CSV, TSV, JSON, and XML spreadsheet data in your browser.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0646\u0638\u0651\u0641 \u0645\u0644\u0641\u0627\u062A Excel \u0648CSV \u0648TSV \u0648JSON \u0648XML \u062F\u0627\u062E\u0644 \u0645\u062A\u0635\u0641\u062D\u0643." },
      intro: { en: "Move spreadsheet data between useful formats, split or combine sheets, and clean rows without uploading your files.", ar: "\u062D\u0648\u0651\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0628\u064A\u0646 \u0635\u064A\u063A \u0645\u0641\u064A\u062F\u0629\u060C \u0648\u0627\u0641\u0635\u0644 \u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0623\u0648 \u0627\u062F\u0645\u062C\u0647\u0627 \u0648\u0646\u0638\u0651\u0641 \u0627\u0644\u0635\u0641\u0648\u0641 \u062F\u0648\u0646 \u0631\u0641\u0639 \u0645\u0644\u0641\u0627\u062A\u0643." }
    },
    {
      slug: "image-editing",
      title: { en: "Image editing tools", ar: "\u0623\u062F\u0648\u0627\u062A \u062A\u062D\u0631\u064A\u0631 \u0627\u0644\u0635\u0648\u0631" },
      description: { en: "Crop, retouch, annotate, tile, and prepare images with practical browser-based editors.", ar: "\u0627\u0642\u0635\u0635 \u0627\u0644\u0635\u0648\u0631 \u0648\u062D\u0633\u0651\u0646\u0647\u0627 \u0648\u0623\u0636\u0641 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0623\u0648 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0639\u0628\u0631 \u0623\u062F\u0648\u0627\u062A \u062A\u062D\u0631\u064A\u0631 \u062A\u0639\u0645\u0644 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." },
      intro: { en: "Make common image edits locally, from crops and color adjustments to contact sheets, collages, and batch resizing.", ar: "\u0646\u0641\u0651\u0630 \u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0627\u0644\u0635\u0648\u0631 \u0645\u062D\u0644\u064A\u064B\u0627\u060C \u0645\u0646 \u0627\u0644\u0642\u0635 \u0648\u0636\u0628\u0637 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0625\u0644\u0649 \u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0648\u062A\u062C\u0645\u064A\u0639 \u0627\u0644\u0635\u0648\u0631 \u0648\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062D\u062C\u0645 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629." }
    },
    {
      slug: "video-editing",
      title: { en: "Video editing tools", ar: "\u0623\u062F\u0648\u0627\u062A \u062A\u062D\u0631\u064A\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" },
      description: { en: "Trim, reframe, filter, resize, merge, and export short video clips in your browser.", ar: "\u0642\u0635\u0651 \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0623\u0639\u062F \u062A\u0623\u0637\u064A\u0631\u0647\u0627 \u0648\u0623\u0636\u0641 \u0627\u0644\u062A\u0623\u062B\u064A\u0631\u0627\u062A \u0648\u063A\u064A\u0651\u0631 \u062D\u062C\u0645\u0647\u0627 \u0648\u0627\u062F\u0645\u062C\u0647\u0627 \u062F\u0627\u062E\u0644 \u0645\u062A\u0635\u0641\u062D\u0643." },
      intro: { en: "Browser-native video tools for short clips. Processing is local and many edits render in real time, so shorter clips work best.", ar: "\u0623\u062F\u0648\u0627\u062A \u0641\u064A\u062F\u064A\u0648 \u062A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0625\u0645\u0643\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0642\u0635\u064A\u0631\u0629. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0642\u062F \u062A\u0633\u062A\u063A\u0631\u0642 \u0645\u062F\u0629 \u0627\u0644\u0639\u0631\u0636 \u0646\u0641\u0633\u0647\u0627\u060C \u0644\u0630\u0627 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0642\u0635\u064A\u0631\u0629 \u0628\u0623\u0641\u0636\u0644 \u0634\u0643\u0644." }
    },
    {
      slug: "audio-editing",
      title: { en: "Audio conversion and editing", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0648\u062A\u062D\u0631\u064A\u0631\u0647" },
      description: { en: "Convert and process common audio files locally in your browser.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0648\u0639\u0627\u0644\u062C\u0647\u0627 \u0645\u062D\u0644\u064A\u064B\u0627 \u062F\u0627\u062E\u0644 \u0645\u062A\u0635\u0641\u062D\u0643." },
      intro: { en: "Browser-based audio conversion, trimming, compression, frequency filtering, and speech transcription. Transcription downloads a public multilingual model on first use; your audio stays on your device.", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0648\u0642\u0635\u0651\u0647 \u0648\u0636\u063A\u0637\u0647 \u0648\u062A\u0631\u0634\u064A\u062D \u062A\u0631\u062F\u062F\u0627\u062A\u0647 \u0648\u0627\u0644\u062A\u0641\u0631\u064A\u063A \u0627\u0644\u0635\u0648\u062A\u064A \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u064A\u0646\u0632\u0651\u0644 \u0627\u0644\u062A\u0641\u0631\u064A\u063A \u0646\u0645\u0648\u0630\u062C\u064B\u0627 \u0639\u0627\u0645\u064B\u0627 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0644\u063A\u0627\u062A \u0639\u0646\u062F \u0623\u0648\u0644 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u060C \u0628\u064A\u0646\u0645\u0627 \u064A\u0628\u0642\u0649 \u0627\u0644\u0635\u0648\u062A \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643." }
    },
    {
      slug: "ocr",
      title: { en: "Arabic and English OCR", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A OCR" },
      description: { en: "Recognize text from images and scanned PDF pages in Arabic and English.", ar: "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0646\u0635\u0648\u0635 \u0641\u064A \u0627\u0644\u0635\u0648\u0631 \u0648\u0635\u0641\u062D\u0627\u062A PDF \u0627\u0644\u0645\u0645\u0633\u0648\u062D\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629." },
      intro: { en: "Text recognition runs in the browser with Tesseract.js. The first run may download language files; table layout is not preserved.", ar: "\u064A\u062C\u0631\u064A \u0627\u0644\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0646\u0635 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 Tesseract.js. \u0642\u062F \u064A\u062A\u0637\u0644\u0628 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0623\u0648\u0644 \u062A\u0646\u0632\u064A\u0644 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0644\u063A\u0629\u060C \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0628\u0646\u064A\u0629 \u0627\u0644\u062C\u062F\u0627\u0648\u0644." }
    },
    {
      slug: "cad-3d",
      title: { en: "CAD and 3D file converters", ar: "\u0645\u062D\u0648\u0644\u0627\u062A \u0645\u0644\u0641\u0627\u062A CAD \u06483D" },
      description: { en: "Preview supported 2D DXF drawings and convert common 3D model formats.", ar: "\u0627\u0639\u0631\u0636 \u0631\u0633\u0648\u0645\u0627\u062A DXF \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0648\u062D\u0648\u0651\u0644 \u0635\u064A\u063A \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629." },
      intro: { en: "These local converters support selected DXF entities and common GLB, GLTF, FBX, OBJ, and STL geometry; they are not full CAD workstations.", ar: "\u062A\u062F\u0639\u0645 \u0647\u0630\u0647 \u0627\u0644\u0645\u062D\u0648\u0644\u0627\u062A \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0643\u064A\u0627\u0646\u0627\u062A DXF \u0645\u062D\u062F\u062F\u0629 \u0648\u0647\u0646\u062F\u0633\u0629 GLB \u0648GLTF \u0648FBX \u0648OBJ \u0648STL \u0627\u0644\u0634\u0627\u0626\u0639\u0629\u061B \u0648\u0647\u064A \u0644\u064A\u0633\u062A \u0628\u062F\u064A\u0644\u064B\u0627 \u0639\u0646 \u0628\u0631\u0627\u0645\u062C CAD \u0627\u0644\u0643\u0627\u0645\u0644\u0629." }
    },
    {
      slug: "currency-tools",
      title: { en: "Currency converter", ar: "\u0645\u062D\u0648\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u062A" },
      description: { en: "Convert amounts using reference exchange rates from Frankfurter.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0645\u0628\u0627\u0644\u063A \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0635\u0631\u0641 \u0627\u0644\u0645\u0631\u062C\u0639\u064A\u0629 \u0645\u0646 Frankfurter." },
      intro: { en: "The converter fetches public reference rates without an API key. Rates may differ from bank, card, or cash-exchange quotes.", ar: "\u064A\u062C\u0644\u0628 \u0627\u0644\u0645\u062D\u0648\u0644 \u0623\u0633\u0639\u0627\u0631\u064B\u0627 \u0645\u0631\u062C\u0639\u064A\u0629 \u0639\u0627\u0645\u0629 \u062F\u0648\u0646 \u0645\u0641\u062A\u0627\u062D API. \u0642\u062F \u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0639\u0646 \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0628\u0646\u0648\u0643 \u0648\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0648\u0627\u0644\u0635\u0631\u0627\u0641\u0629." }
    },
    {
      slug: "developer-tools",
      title: { en: "Developer formatters and converters", ar: "\u0645\u0646\u0633\u0642\u0627\u062A \u0648\u0645\u062D\u0648\u0644\u0627\u062A \u0644\u0644\u0645\u0637\u0648\u0631\u064A\u0646" },
      description: { en: "Format and convert JSON, XML, HTML, CSS, and SQL snippets locally.", ar: "\u0646\u0633\u0651\u0642 \u0648\u062D\u0648\u0651\u0644 \u0645\u0642\u062A\u0637\u0641\u0627\u062A JSON \u0648XML \u0648HTML \u0648CSS \u0648SQL \u0645\u062D\u0644\u064A\u064B\u0627." },
      intro: { en: "These lightweight browser tools process pasted text locally. Formatting is best-effort and is not a substitute for a full parser or validator.", ar: "\u062A\u0639\u0627\u0644\u062C \u0647\u0630\u0647 \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0644\u0635\u0642 \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u062A\u0642\u0631\u064A\u0628\u064A \u0648\u0644\u0627 \u064A\u063A\u0646\u064A \u0639\u0646 \u0645\u062D\u0644\u0644 \u0623\u0648 \u0645\u062F\u0642\u0642 \u0643\u0627\u0645\u0644." }
    },
    {
      slug: "generators",
      title: { en: "Useful generators", ar: "\u0645\u0648\u0644\u062F\u0627\u062A \u0639\u0645\u0644\u064A\u0629" },
      description: { en: "Create QR codes, barcodes, printable invoices, and resume drafts in your browser.", ar: "\u0623\u0646\u0634\u0626 \u0631\u0645\u0648\u0632 QR \u0648\u0628\u0627\u0631\u0643\u0648\u062F \u0648\u0641\u0648\u0627\u062A\u064A\u0631 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629 \u0648\u0645\u0633\u0648\u062F\u0627\u062A \u0633\u064A\u0631 \u0630\u0627\u062A\u064A\u0629 \u0641\u064A \u0645\u062A\u0635\u0641\u062D\u0643." },
      intro: { en: "Generated QR and Code 128B barcodes are local SVG files. Invoice and resume outputs are printable HTML documents.", ar: "\u062A\u064F\u0646\u0634\u0623 \u0631\u0645\u0648\u0632 QR \u0648Code 128B \u0645\u062D\u0644\u064A\u064B\u0627 \u0643\u0645\u0644\u0641\u0627\u062A SVG\u060C \u0648\u062A\u0643\u0648\u0646 \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631 \u0648\u0627\u0644\u0633\u064A\u0631 \u0627\u0644\u0630\u0627\u062A\u064A\u0629 \u0645\u0633\u062A\u0646\u062F\u0627\u062A HTML \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629." }
    }
  ],
  tools: [
    { id: "pdf-to-text", group: "documents", op: "pdfToText", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to text", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 \u0646\u0635" }, description: { en: "Extract selectable text from every page of a PDF into a downloadable text file.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0645\u0646 \u0635\u0641\u062D\u0627\u062A PDF \u0648\u0627\u062D\u0641\u0638\u0647 \u0641\u064A \u0645\u0644\u0641 \u0646\u0635\u064A." } },
    { id: "pdf-to-png", group: "documents", op: "pdfRenderPng", form: "renderPages", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to PNG images", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 \u0635\u0648\u0631 PNG" }, description: { en: "Render selected PDF pages as sharp PNG images and download them together in a ZIP.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631 PNG \u0648\u0627\u0636\u062D\u0629 \u0648\u0646\u0632\u0651\u0644\u0647\u0627 \u0645\u062C\u0645\u0651\u0639\u0629 \u0641\u064A ZIP." } },
    { id: "pdf-to-jpg", group: "documents", op: "pdfRenderJpg", form: "renderPages", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to JPG images", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 \u0635\u0648\u0631 JPG" }, description: { en: "Render PDF pages as compact JPEG images at a resolution you choose.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0625\u0644\u0649 \u0635\u0648\u0631 JPEG \u0628\u062D\u062C\u0645 \u0645\u0646\u0627\u0633\u0628 \u0648\u0628\u062F\u0642\u0629 \u062A\u062E\u062A\u0627\u0631\u0647\u0627." } },
    { id: "pdf-split-pages", group: "documents", op: "pdfSplit", form: "splitPages", accept: "application/pdf,.pdf", files: 1, title: { en: "Split PDF into page groups", ar: "\u062A\u0642\u0633\u064A\u0645 PDF \u0625\u0644\u0649 \u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0635\u0641\u062D\u0627\u062A" }, description: { en: "Split a long PDF into separate files using page ranges such as 1-3, 4-8.", ar: "\u0642\u0633\u0651\u0645 \u0645\u0644\u0641 PDF \u0625\u0644\u0649 \u0645\u0644\u0641\u0627\u062A \u0645\u0646\u0641\u0635\u0644\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0646\u0637\u0627\u0642\u0627\u062A \u0645\u062B\u0644 1-3 \u06484-8." } },
    { id: "pdf-extract-pages", group: "documents", op: "pdfExtract", form: "pageList", accept: "application/pdf,.pdf", files: 1, title: { en: "Extract PDF pages", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0635\u0641\u062D\u0627\u062A \u0645\u0646 PDF" }, description: { en: "Keep only the page numbers you choose and save them as a new PDF.", ar: "\u0627\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u062E\u062A\u0627\u0631\u0647\u0627 \u0641\u0642\u0637 \u0648\u0627\u062D\u0641\u0638\u0647\u0627 \u0641\u064A \u0645\u0644\u0641 PDF \u062C\u062F\u064A\u062F." } },
    { id: "pdf-delete-pages", group: "documents", op: "pdfDelete", form: "pageList", accept: "application/pdf,.pdf", files: 1, title: { en: "Delete PDF pages", ar: "\u062D\u0630\u0641 \u0635\u0641\u062D\u0627\u062A \u0645\u0646 PDF" }, description: { en: "Remove selected pages from a PDF while preserving the remaining page order.", ar: "\u0627\u062D\u0630\u0641 \u0635\u0641\u062D\u0627\u062A \u0645\u062D\u062F\u062F\u0629 \u0645\u0646 PDF \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u062A\u0628\u0642\u064A\u0629." } },
    { id: "pdf-reorder-pages", group: "documents", op: "pdfReorder", form: "pageOrder", accept: "application/pdf,.pdf", files: 1, title: { en: "Reorder PDF pages", ar: "\u0625\u0639\u0627\u062F\u0629 \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Arrange every PDF page in a custom order, for example 3,1,2,4.", ar: "\u0631\u062A\u0651\u0628 \u0635\u0641\u062D\u0627\u062A PDF \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0630\u064A \u062A\u0631\u064A\u062F\u0647\u060C \u0645\u062B\u0644 3\u060C1\u060C2\u060C4." } },
    { id: "pdf-duplicate-pages", group: "documents", op: "pdfDuplicate", form: "duplicatePages", accept: "application/pdf,.pdf", files: 1, title: { en: "Duplicate PDF pages", ar: "\u0646\u0633\u062E \u0635\u0641\u062D\u0627\u062A PDF \u0645\u0643\u0631\u0631\u0629" }, description: { en: "Repeat every page in order a chosen number of times and save one PDF.", ar: "\u0643\u0631\u0651\u0631 \u0643\u0644 \u0635\u0641\u062D\u0629 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0639\u062F\u062F\u064B\u0627 \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0627\u062D\u0641\u0638 \u0645\u0644\u0641 PDF \u0648\u0627\u062D\u062F\u064B\u0627." } },
    { id: "pdf-page-numbers", group: "documents", op: "pdfPageNumbers", form: "pageNumbers", accept: "application/pdf,.pdf", files: 1, title: { en: "Add PDF page numbers", ar: "\u0625\u0636\u0627\u0641\u0629 \u0623\u0631\u0642\u0627\u0645 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Add numbered footers to PDF pages with a starting number and adjustable size.", ar: "\u0623\u0636\u0641 \u062A\u0631\u0642\u064A\u0645\u064B\u0627 \u0623\u0633\u0641\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0645\u0639 \u062A\u062D\u062F\u064A\u062F \u0631\u0642\u0645 \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u062D\u062C\u0645 \u0627\u0644\u062E\u0637." } },
    { id: "pdf-bates-numbering", group: "documents", op: "pdfBates", form: "batesNumbering", accept: "application/pdf,.pdf", files: 1, title: { en: "Add Bates numbers to a PDF", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0631\u0642\u064A\u0645 Bates \u0625\u0644\u0649 PDF" }, description: { en: "Stamp sequential Bates identifiers with a prefix, padded digits, and placement.", ar: "\u0623\u0636\u0641 \u0645\u0639\u0631\u0651\u0641\u0627\u062A Bates \u0645\u062A\u0633\u0644\u0633\u0644\u0629 \u0628\u0628\u0627\u062F\u0626\u0629 \u0648\u062E\u0627\u0646\u0627\u062A \u0645\u0645\u0644\u0648\u0621\u0629 \u0648\u0645\u0648\u0636\u0639 \u062A\u062E\u062A\u0627\u0631\u0647." } },
    { id: "pdf-watermark", group: "documents", op: "pdfWatermark", form: "watermark", accept: "application/pdf,.pdf", files: 1, title: { en: "Watermark a PDF", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0625\u0644\u0649 PDF" }, description: { en: "Stamp a light, angled text watermark across each page of a PDF.", ar: "\u0636\u0639 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0646\u0635\u064A\u0629 \u0645\u0627\u0626\u0644\u0629 \u0648\u0634\u0641\u0627\u0641\u0629 \u0639\u0644\u0649 \u0635\u0641\u062D\u0627\u062A \u0645\u0644\u0641 PDF." } },
    { id: "pdf-header-footer", group: "documents", op: "pdfHeaderFooter", form: "headerFooter", accept: "application/pdf,.pdf", files: 1, title: { en: "Add PDF headers and footers", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0631\u0648\u064A\u0633\u0629 \u0648\u062A\u0630\u064A\u064A\u0644 \u0625\u0644\u0649 PDF" }, description: { en: "Add custom header or footer text to every page, with optional page numbering.", ar: "\u0623\u0636\u0641 \u0646\u0635\u064B\u0627 \u0645\u062E\u0635\u0635\u064B\u0627 \u0641\u064A \u062A\u0631\u0648\u064A\u0633\u0629 \u0623\u0648 \u062A\u0630\u064A\u064A\u0644 \u0643\u0644 \u0635\u0641\u062D\u0629 \u0645\u0639 \u062E\u064A\u0627\u0631 \u062A\u0631\u0642\u064A\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A." } },
    { id: "pdf-add-blank-pages", group: "documents", op: "pdfBlankPages", form: "blankPages", accept: "application/pdf,.pdf", files: 1, title: { en: "Insert blank PDF pages", ar: "\u0625\u062F\u0631\u0627\u062C \u0635\u0641\u062D\u0627\u062A \u0641\u0627\u0631\u063A\u0629 \u0641\u064A PDF" }, description: { en: "Insert one or more blank pages before a selected page in an existing PDF.", ar: "\u0623\u062F\u0631\u062C \u0635\u0641\u062D\u0629 \u0641\u0627\u0631\u063A\u0629 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0642\u0628\u0644 \u0635\u0641\u062D\u0629 \u062A\u062E\u062A\u0627\u0631\u0647\u0627 \u062F\u0627\u062E\u0644 \u0645\u0644\u0641 PDF." } },
    { id: "pdf-crop-margins", group: "documents", op: "pdfCrop", form: "pdfMargins", accept: "application/pdf,.pdf", files: 1, title: { en: "Crop PDF page margins", ar: "\u0642\u0635 \u0647\u0648\u0627\u0645\u0634 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Trim equal page margins from a PDF using a point measurement.", ar: "\u0627\u0642\u0635\u0635 \u0647\u0648\u0627\u0645\u0634 \u0635\u0641\u062D\u0627\u062A PDF \u0628\u0645\u0642\u062F\u0627\u0631 \u0645\u062A\u0633\u0627\u0648\u064D \u062A\u062D\u062F\u062F\u0647 \u0628\u0627\u0644\u0646\u0642\u0627\u0637." } },
    { id: "pdf-edit-metadata", group: "documents", op: "pdfEditMetadata", form: "pdfMetadata", accept: "application/pdf,.pdf", files: 1, title: { en: "Edit PDF metadata", ar: "\u062A\u062D\u0631\u064A\u0631 \u0628\u064A\u0627\u0646\u0627\u062A PDF \u0627\u0644\u0648\u0635\u0641\u064A\u0629" }, description: { en: "Set a PDF title, author, subject, and keywords before saving a fresh copy.", ar: "\u062D\u0631\u0651\u0631 \u0639\u0646\u0648\u0627\u0646 PDF \u0648\u0645\u0624\u0644\u0641\u0647 \u0648\u0645\u0648\u0636\u0648\u0639\u0647 \u0648\u0643\u0644\u0645\u0627\u062A\u0647 \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u062B\u0645 \u0627\u062D\u0641\u0638 \u0646\u0633\u062E\u0629 \u062C\u062F\u064A\u062F\u0629." } },
    { id: "pdf-clean-metadata", group: "documents", op: "pdfCleanMetadata", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Remove PDF metadata", ar: "\u0625\u0632\u0627\u0644\u0629 \u0628\u064A\u0627\u0646\u0627\u062A PDF \u0627\u0644\u0648\u0635\u0641\u064A\u0629" }, description: { en: "Clear common document metadata fields and download a cleaned PDF copy.", ar: "\u0627\u0645\u0633\u062D \u062D\u0642\u0648\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u0646\u062F \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E\u0629 \u0645\u0646\u0642\u062D\u0629." } },
    { id: "pdf-fill-form", group: "documents", op: "pdfFillForm", form: "pdfFormValues", accept: "application/pdf,.pdf", files: 1, title: { en: "Fill PDF form fields", ar: "\u062A\u0639\u0628\u0626\u0629 \u062D\u0642\u0648\u0644 \u0646\u0645\u0627\u0630\u062C PDF" }, description: { en: "List the interactive fields in a PDF form, enter values by field name, and save them.", ar: "\u0627\u0639\u0631\u0636 \u0627\u0644\u062D\u0642\u0648\u0644 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0641\u064A \u0646\u0645\u0648\u0630\u062C PDF\u060C \u0648\u0623\u062F\u062E\u0644 \u0627\u0644\u0642\u064A\u0645 \u062D\u0633\u0628 \u0627\u0633\u0645 \u0627\u0644\u062D\u0642\u0644 \u0648\u0627\u062D\u0641\u0638\u0647\u0627." } },
    { id: "pdf-flatten-form", group: "documents", op: "pdfFlattenForm", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Flatten a PDF form", ar: "\u062A\u0633\u0637\u064A\u062D \u0646\u0645\u0648\u0630\u062C PDF" }, description: { en: "Flatten supported PDF form fields into page content so their current values are fixed.", ar: "\u062D\u0648\u0651\u0644 \u062D\u0642\u0648\u0644 \u0646\u0645\u0648\u0630\u062C PDF \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 \u0645\u062D\u062A\u0648\u0649 \u062B\u0627\u0628\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0641\u062D\u0629." } },
    { id: "pdf-page-report", group: "documents", op: "pdfPageReport", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF page size report", ar: "\u062A\u0642\u0631\u064A\u0631 \u0623\u062D\u062C\u0627\u0645 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Inspect page count, dimensions, rotation, and common metadata in a PDF.", ar: "\u0627\u0641\u062D\u0635 \u0639\u062F\u062F \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0648\u0623\u0628\u0639\u0627\u062F\u0647\u0627 \u0648\u0627\u062A\u062C\u0627\u0647\u0647\u0627 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0641\u064A PDF." } },
    { id: "pdf-compare-text", group: "documents", op: "pdfCompare", form: "none", accept: "application/pdf,.pdf", files: 2, title: { en: "Compare text in two PDFs", ar: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0627\u0644\u0646\u0635 \u0628\u064A\u0646 \u0645\u0644\u0641\u064A PDF" }, description: { en: "Extract text from two PDFs and show the lines that differ between them.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0645\u0646 \u0645\u0644\u0641\u064A PDF \u0648\u0627\u0639\u0631\u0636 \u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u0645\u062E\u062A\u0644\u0641\u0629 \u0628\u064A\u0646\u0647\u0645\u0627." } },
    { id: "pdf-resave", group: "documents", op: "pdfResave", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Rebuild a PDF copy", ar: "\u0625\u0639\u0627\u062F\u0629 \u062D\u0641\u0638 \u0646\u0633\u062E\u0629 PDF" }, description: { en: "Open and resave a supported PDF locally to rebuild its document structure.", ar: "\u0627\u0641\u062A\u062D \u0645\u0644\u0641 PDF \u0645\u062F\u0639\u0648\u0645\u064B\u0627 \u0648\u0623\u0639\u062F \u062D\u0641\u0638\u0647 \u0645\u062D\u0644\u064A\u064B\u0627 \u0644\u0625\u0639\u0627\u062F\u0629 \u0628\u0646\u0627\u0621 \u0628\u0646\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F." } },
    { id: "pdf-raster-compress", group: "documents", op: "pdfRasterCompress", form: "pdfQuality", accept: "application/pdf,.pdf", files: 1, title: { en: "Reduce PDF size by rasterizing", ar: "\u062A\u0642\u0644\u064A\u0644 \u062D\u062C\u0645 PDF \u0628\u062A\u062D\u0648\u064A\u0644\u0647 \u0625\u0644\u0649 \u0635\u0648\u0631" }, description: { en: "Create a smaller image-based PDF by rendering pages at a chosen quality; selectable text is not preserved.", ar: "\u0623\u0646\u0634\u0626 PDF \u0623\u0635\u063A\u0631 \u0628\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0625\u0644\u0649 \u0635\u0648\u0631 \u0628\u0627\u0644\u062C\u0648\u062F\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629\u061B \u0644\u0646 \u064A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u062A\u062D\u062F\u064A\u062F." } },
    { id: "docx-to-text", group: "documents", op: "docxToText", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to text", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 \u0646\u0635" }, description: { en: "Extract paragraphs and table text from a DOCX document into a plain text file.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0648\u0646\u0635\u0648\u0635 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0645\u0646 \u0645\u0633\u062A\u0646\u062F DOCX \u0625\u0644\u0649 \u0645\u0644\u0641 \u0646\u0635\u064A." } },
    { id: "docx-to-html", group: "documents", op: "docxToHtml", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to HTML", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 HTML" }, description: { en: "Convert a DOCX document to browser-ready HTML while retaining common headings and lists.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0633\u062A\u0646\u062F DOCX \u0625\u0644\u0649 HTML \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0634\u0627\u0626\u0639\u0629." } },
    { id: "docx-to-markdown", group: "documents", op: "docxToMarkdown", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to Markdown", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 Markdown" }, description: { en: "Convert common DOCX paragraphs, headings, lists, and tables into Markdown.", ar: "\u062D\u0648\u0651\u0644 \u0641\u0642\u0631\u0627\u062A DOCX \u0648\u0639\u0646\u0627\u0648\u064A\u0646\u0647 \u0648\u0642\u0648\u0627\u0626\u0645\u0647 \u0648\u062C\u062F\u0627\u0648\u0644\u0647 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0625\u0644\u0649 Markdown." } },
    { id: "docx-to-pdf", group: "documents", op: "docxToPdf", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 PDF" }, description: { en: "Convert a DOCX file to a PDF in your browser using a print-quality HTML rendering.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641 DOCX \u0625\u0644\u0649 PDF \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0639\u0628\u0631 \u0639\u0631\u0636 HTML \u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0637\u0628\u0627\u0639\u0629." } },
    { id: "pdf-to-docx", group: "documents", op: "pdfToDocx", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF text to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 \u0646\u0635 PDF \u0625\u0644\u0649 Word DOCX" }, description: { en: "Extract selectable PDF text and place it into an editable Word document.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0645\u0646 PDF \u0648\u0636\u0639\u0647 \u0641\u064A \u0645\u0633\u062A\u0646\u062F Word \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0631\u064A\u0631." } },
    { id: "text-to-docx", group: "documents", op: "textToDocx", form: "textInput", accept: "", files: 0, title: { en: "Text to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 Word DOCX" }, description: { en: "Turn pasted plain text into a downloadable Word document with paragraphs.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0644\u0635\u0642 \u0625\u0644\u0649 \u0645\u0633\u062A\u0646\u062F Word \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0646\u0632\u064A\u0644 \u0645\u0639 \u0641\u0642\u0631\u0627\u062A \u0645\u0631\u062A\u0628\u0629." } },
    { id: "markdown-to-docx", group: "documents", op: "markdownToDocx", form: "textInput", accept: "", files: 0, title: { en: "Markdown to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 Markdown \u0625\u0644\u0649 Word DOCX" }, description: { en: "Convert Markdown headings, lists, and paragraphs into an editable DOCX file.", ar: "\u062D\u0648\u0651\u0644 \u0639\u0646\u0627\u0648\u064A\u0646 Markdown \u0648\u0642\u0648\u0627\u0626\u0645\u0647 \u0648\u0641\u0642\u0631\u0627\u062A\u0647 \u0625\u0644\u0649 \u0645\u0644\u0641 DOCX \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0631\u064A\u0631." } },
    { id: "html-to-docx", group: "documents", op: "htmlToDocx", form: "textInput", accept: "", files: 0, title: { en: "HTML to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 HTML \u0625\u0644\u0649 Word DOCX" }, description: { en: "Convert pasted HTML content into a Word document with common text formatting.", ar: "\u062D\u0648\u0651\u0644 \u0645\u062D\u062A\u0648\u0649 HTML \u0627\u0644\u0645\u0644\u0635\u0642 \u0625\u0644\u0649 \u0645\u0633\u062A\u0646\u062F Word \u0645\u0639 \u0627\u0644\u062A\u0646\u0633\u064A\u0642\u0627\u062A \u0627\u0644\u0646\u0635\u064A\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629." } },
    { id: "text-to-pdf", group: "documents", op: "textToPdf", form: "textInput", accept: "", files: 0, title: { en: "Text to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 PDF" }, description: { en: "Create a paginated PDF using browser rendering; the exported text may not remain selectable or searchable.", ar: "\u0623\u0646\u0634\u0626 PDF \u0645\u0642\u0633\u0645\u064B\u0627 \u0625\u0644\u0649 \u0635\u0641\u062D\u0627\u062A \u0639\u0628\u0631 \u0639\u0631\u0636 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0642\u062F \u0644\u0627 \u064A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0623\u0648 \u0627\u0644\u0628\u062D\u062B." } },
    { id: "csv-to-docx-table", group: "documents", op: "csvToDocxTable", form: "none", accept: ".csv,text/csv,.tsv,text/tab-separated-values", files: 1, title: { en: "CSV to Word table", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Word" }, description: { en: "Convert a CSV or TSV file into a formatted table inside a DOCX document.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641 CSV \u0623\u0648 TSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 \u0645\u0646\u0633\u0642 \u062F\u0627\u062E\u0644 \u0645\u0633\u062A\u0646\u062F DOCX." } },
    { id: "xlsx-to-csv", group: "spreadsheets", op: "xlsxToCsv", form: "sheetName", accept: ".xlsx,.xls,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", files: 1, title: { en: "Excel to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 CSV" }, description: { en: "Export a selected Excel worksheet to a standards-safe CSV file.", ar: "\u0635\u062F\u0651\u0631 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0645\u0646 Excel \u0625\u0644\u0649 \u0645\u0644\u0641 CSV \u0645\u062A\u0648\u0627\u0641\u0642 \u0645\u0639 \u0627\u0644\u0645\u0639\u0627\u064A\u064A\u0631." } },
    { id: "xlsx-to-json", group: "spreadsheets", op: "xlsxToJson", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to JSON", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 JSON" }, description: { en: "Convert an Excel worksheet into JSON records using its first row as column names.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 Excel \u0625\u0644\u0649 \u0633\u062C\u0644\u0627\u062A JSON \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0643\u0623\u0633\u0645\u0627\u0621 \u0644\u0644\u0623\u0639\u0645\u062F\u0629." } },
    { id: "xlsx-to-html", group: "spreadsheets", op: "xlsxToHtml", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to HTML table", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML" }, description: { en: "Turn a worksheet into a clean HTML table that you can reuse on a website.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML \u0648\u0627\u0636\u062D \u064A\u0645\u0643\u0646 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647 \u0641\u064A \u0645\u0648\u0642\u0639\u0643." } },
    { id: "xlsx-to-markdown", group: "spreadsheets", op: "xlsxToMarkdown", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to Markdown table", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown" }, description: { en: "Convert worksheet rows into a Markdown table for documentation and repositories.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u0648\u0641 \u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown \u0644\u0644\u062A\u0648\u062B\u064A\u0642 \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u062F\u0639\u0627\u062A." } },
    { id: "xlsx-to-tsv", group: "spreadsheets", op: "xlsxToTsv", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to TSV", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 TSV" }, description: { en: "Export a worksheet as tab-separated values for databases and data pipelines.", ar: "\u0635\u062F\u0651\u0631 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0628\u0635\u064A\u063A\u0629 \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u062C\u062F\u0648\u0644\u0629 \u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0645\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A." } },
    { id: "xlsx-clean-empty-rows", group: "spreadsheets", op: "xlsxCleanRows", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Remove empty Excel rows", ar: "\u062D\u0630\u0641 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0645\u0646 Excel" }, description: { en: "Remove fully blank rows and columns from a worksheet and save a clean workbook.", ar: "\u0627\u062D\u0630\u0641 \u0627\u0644\u0635\u0641\u0648\u0641 \u0648\u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0645\u0646 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0648\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0635\u0646\u0641 \u0627\u0644\u0645\u0646\u0642\u062D." } },
    { id: "xlsx-merge-sheets", group: "spreadsheets", op: "xlsxMergeSheets", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Merge Excel worksheets", ar: "\u062F\u0645\u062C \u0623\u0648\u0631\u0627\u0642 Excel" }, description: { en: "Combine all worksheets into one sheet, adding a source-sheet column to each row.", ar: "\u0627\u062F\u0645\u062C \u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0639\u0645\u0644 \u0641\u064A \u0648\u0631\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u0639\u0645\u0648\u062F \u064A\u0648\u0636\u062D \u0627\u0633\u0645 \u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629." } },
    { id: "xlsx-split-sheets", group: "spreadsheets", op: "xlsxSplitSheets", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Split Excel workbook sheets", ar: "\u0641\u0635\u0644 \u0623\u0648\u0631\u0627\u0642 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Export each worksheet as its own workbook and download all results in a ZIP file.", ar: "\u0635\u062F\u0651\u0631 \u0643\u0644 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0641\u064A \u0645\u0635\u0646\u0641 \u0645\u0633\u062A\u0642\u0644 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0645\u062C\u0645\u0639\u0629 \u0641\u064A \u0645\u0644\u0641 ZIP." } },
    { id: "xlsx-to-pdf", group: "spreadsheets", op: "xlsxToPdf", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel worksheet to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 \u0648\u0631\u0642\u0629 Excel \u0625\u0644\u0649 PDF" }, description: { en: "Render a worksheet as a paginated PDF table suitable for printing and sharing.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0625\u0644\u0649 PDF \u0645\u0642\u0633\u0645 \u0644\u0635\u0641\u062D\u0627\u062A \u0648\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0637\u0628\u0627\u0639\u0629 \u0648\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629." } },
    { id: "csv-to-xlsx", group: "spreadsheets", op: "csvToXlsx", form: "none", accept: ".csv,text/csv", files: 1, title: { en: "CSV to Excel workbook", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Import a CSV file into an editable XLSX workbook with text and numeric values.", ar: "\u0627\u0633\u062A\u0648\u0631\u062F \u0645\u0644\u0641 CSV \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 XLSX \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0631\u064A\u0631 \u0645\u0639 \u062F\u0639\u0645 \u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645." } },
    { id: "json-to-xlsx", group: "spreadsheets", op: "jsonToXlsx", form: "textInput", accept: "", files: 0, title: { en: "JSON to Excel workbook", ar: "\u062A\u062D\u0648\u064A\u0644 JSON \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Paste an array of JSON records and convert its fields into Excel columns.", ar: "\u0627\u0644\u0635\u0642 \u0645\u0635\u0641\u0648\u0641\u0629 \u0633\u062C\u0644\u0627\u062A JSON \u0648\u062D\u0648\u0651\u0644 \u062D\u0642\u0648\u0644\u0647\u0627 \u0625\u0644\u0649 \u0623\u0639\u0645\u062F\u0629 Excel." } },
    { id: "tsv-to-xlsx", group: "spreadsheets", op: "tsvToXlsx", form: "none", accept: ".tsv,.txt,text/tab-separated-values", files: 1, title: { en: "TSV to Excel workbook", ar: "\u062A\u062D\u0648\u064A\u0644 TSV \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Convert a tab-separated file into an XLSX workbook while keeping cell boundaries.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641\u064B\u0627 \u0645\u0641\u0635\u0648\u0644\u064B\u0627 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u062C\u062F\u0648\u0644\u0629 \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 XLSX \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u062D\u062F\u0648\u062F \u0627\u0644\u062E\u0644\u0627\u064A\u0627." } },
    { id: "csv-to-json-file", group: "spreadsheets", op: "csvToJsonFile", form: "none", accept: ".csv,text/csv", files: 1, title: { en: "CSV to JSON file", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u0645\u0644\u0641 JSON" }, description: { en: "Convert a CSV file with a header row into a downloadable array of JSON records.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641 CSV \u0630\u064A \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646 \u0625\u0644\u0649 \u0645\u0635\u0641\u0648\u0641\u0629 \u0633\u062C\u0644\u0627\u062A JSON \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0646\u0632\u064A\u0644." } },
    { id: "csv-merge-files", group: "spreadsheets", op: "csvMerge", form: "none", accept: ".csv,text/csv", files: 2, title: { en: "Merge CSV files", ar: "\u062F\u0645\u062C \u0645\u0644\u0641\u0627\u062A CSV" }, description: { en: "Combine CSV files that share column headings and keep one header row.", ar: "\u0627\u062F\u0645\u062C \u0645\u0644\u0641\u0627\u062A CSV \u0630\u0627\u062A \u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629 \u0645\u0639 \u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u062D\u062F." } },
    { id: "csv-split-rows", group: "spreadsheets", op: "csvSplit", form: "splitRows", accept: ".csv,text/csv", files: 1, title: { en: "Split a large CSV by rows", ar: "\u062A\u0642\u0633\u064A\u0645 CSV \u0643\u0628\u064A\u0631 \u062D\u0633\u0628 \u0627\u0644\u0635\u0641\u0648\u0641" }, description: { en: "Split a CSV into smaller numbered files while repeating the header in each part.", ar: "\u0642\u0633\u0651\u0645 CSV \u0625\u0644\u0649 \u0645\u0644\u0641\u0627\u062A \u0623\u0635\u063A\u0631 \u0645\u0631\u0642\u0645\u0629 \u0645\u0639 \u062A\u0643\u0631\u0627\u0631 \u0635\u0641 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u064A \u0643\u0644 \u062C\u0632\u0621." } },
    { id: "csv-to-html", group: "spreadsheets", op: "csvToHtml", form: "none", accept: ".csv,text/csv,.tsv,.txt", files: 1, title: { en: "CSV to HTML table", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML" }, description: { en: "Convert delimited data into an accessible HTML table with escaped cell content.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0641\u0635\u0648\u0644\u0629 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML \u0642\u0627\u0628\u0644 \u0644\u0644\u0648\u0635\u0648\u0644 \u0645\u0639 \u062A\u0647\u0631\u064A\u0628 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u062E\u0644\u0627\u064A\u0627." } },
    { id: "csv-to-xml", group: "spreadsheets", op: "csvToXml", form: "none", accept: ".csv,text/csv", files: 1, title: { en: "CSV to XML", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 XML" }, description: { en: "Turn CSV records into well-formed XML using the header row as element names.", ar: "\u062D\u0648\u0651\u0644 \u0633\u062C\u0644\u0627\u062A CSV \u0625\u0644\u0649 XML \u0635\u0627\u0644\u062D \u0645\u0639 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0635\u0641 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0643\u0623\u0633\u0645\u0627\u0621 \u0644\u0644\u0639\u0646\u0627\u0635\u0631." } },
    { id: "xml-to-csv", group: "spreadsheets", op: "xmlToCsv", form: "none", accept: ".xml,text/xml,application/xml", files: 1, title: { en: "XML records to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 \u0633\u062C\u0644\u0627\u062A XML \u0625\u0644\u0649 CSV" }, description: { en: "Convert a simple XML list of repeated records into a CSV table.", ar: "\u062D\u0648\u0651\u0644 \u0642\u0627\u0626\u0645\u0629 XML \u0628\u0633\u064A\u0637\u0629 \u0645\u0646 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 CSV." } },
    { id: "csv-clean-rows", group: "spreadsheets", op: "csvClean", form: "none", accept: ".csv,text/csv,.tsv,.txt", files: 1, title: { en: "Clean and deduplicate CSV", ar: "\u062A\u0646\u0638\u064A\u0641 CSV \u0648\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u062A\u0643\u0631\u0627\u0631" }, description: { en: "Trim cell whitespace, remove blank rows, and optionally deduplicate identical records.", ar: "\u0646\u0638\u0651\u0641 \u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0648\u0627\u062D\u0630\u0641 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0648\u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629." } },
    { id: "csv-filter-sort", group: "spreadsheets", op: "csvFilterSort", form: "csvFilter", accept: ".csv,text/csv,.tsv,.txt", files: 1, title: { en: "Filter and sort CSV rows", ar: "\u062A\u0635\u0641\u064A\u0629 \u0648\u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u0648\u0641 CSV" }, description: { en: "Keep rows matching a column value and optionally sort the result by another column.", ar: "\u0627\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0642\u064A\u0645\u0629 \u0639\u0645\u0648\u062F\u060C \u0648\u0631\u062A\u0651\u0628 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u064B\u0627 \u062D\u0633\u0628 \u0639\u0645\u0648\u062F \u0622\u062E\u0631." } },
    { id: "image-crop", group: "image-editing", op: "imageCrop", form: "imageCrop", accept: "image/*", files: 1, title: { en: "Crop an image", ar: "\u0642\u0635 \u0635\u0648\u0631\u0629" }, description: { en: "Crop an image by pixel coordinates and download the selected region.", ar: "\u0627\u0642\u0635\u0635 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0627\u0644\u0628\u0643\u0633\u0644 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0645\u062D\u062F\u062F." } },
    { id: "image-rotate", group: "image-editing", op: "imageRotate", form: "imageRotate", accept: "image/*", files: 1, title: { en: "Rotate an image", ar: "\u062A\u062F\u0648\u064A\u0631 \u0635\u0648\u0631\u0629" }, description: { en: "Rotate an image by 90, 180, or 270 degrees without stretching it.", ar: "\u062F\u0648\u0651\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 90 \u0623\u0648 180 \u0623\u0648 270 \u062F\u0631\u062C\u0629 \u062F\u0648\u0646 \u062A\u0645\u062F\u064A\u062F\u0647\u0627." } },
    { id: "image-flip", group: "image-editing", op: "imageFlip", form: "imageFlip", accept: "image/*", files: 1, title: { en: "Flip an image", ar: "\u0642\u0644\u0628 \u0635\u0648\u0631\u0629" }, description: { en: "Flip an image horizontally or vertically and download the edited copy.", ar: "\u0627\u0642\u0644\u0628 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0641\u0642\u064A\u064B\u0627 \u0623\u0648 \u0639\u0645\u0648\u062F\u064A\u064B\u0627 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u062F\u0651\u0644\u0629." } },
    { id: "image-watermark", group: "image-editing", op: "imageWatermark", form: "imageWatermark", accept: "image/*", files: 1, title: { en: "Add an image watermark", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629" }, description: { en: "Overlay custom text on an image with adjustable color, size, and placement.", ar: "\u0623\u0636\u0641 \u0646\u0635\u064B\u0627 \u0645\u062E\u0635\u0635\u064B\u0627 \u0641\u0648\u0642 \u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u0644\u0648\u0646 \u0648\u0627\u0644\u062D\u062C\u0645 \u0648\u0627\u0644\u0645\u0648\u0636\u0639." } },
    { id: "image-text-overlay", group: "image-editing", op: "imageText", form: "imageText", accept: "image/*", files: 1, title: { en: "Add text to an image", ar: "\u0625\u0636\u0627\u0641\u0629 \u0646\u0635 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629" }, description: { en: "Place a caption on an image with a readable background and configurable alignment.", ar: "\u0636\u0639 \u062A\u0639\u0644\u064A\u0642\u064B\u0627 \u0646\u0635\u064A\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0644\u0641\u064A\u0629 \u0648\u0627\u0636\u062D\u0629 \u0648\u0645\u062D\u0627\u0630\u0627\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062E\u0635\u064A\u0635." } },
    { id: "image-grayscale", group: "image-editing", op: "imageGrayscale", form: "none", accept: "image/*", files: 1, title: { en: "Make an image grayscale", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F" }, description: { en: "Convert a color image to grayscale while preserving its original pixel dimensions.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0644\u0648\u0646\u0629 \u0625\u0644\u0649 \u062A\u062F\u0631\u062C\u0627\u062A \u0631\u0645\u0627\u062F\u064A\u0629 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0623\u0628\u0639\u0627\u062F\u0647\u0627." } },
    { id: "image-sepia", group: "image-editing", op: "imageSepia", form: "none", accept: "image/*", files: 1, title: { en: "Apply a sepia image effect", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u0623\u062B\u064A\u0631 \u0633\u064A\u0628\u064A\u0627 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Give an image a warm sepia tone using a browser canvas filter.", ar: "\u0623\u0636\u0641 \u0644\u0644\u0635\u0648\u0631\u0629 \u062F\u0631\u062C\u0629 \u0633\u064A\u0628\u064A\u0627 \u062F\u0627\u0641\u0626\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u0631\u0634\u062D Canvas \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "image-invert", group: "image-editing", op: "imageInvert", form: "none", accept: "image/*", files: 1, title: { en: "Invert image colors", ar: "\u0639\u0643\u0633 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Create a negative-color version of an image and save it locally.", ar: "\u0623\u0646\u0634\u0626 \u0646\u0633\u062E\u0629 \u0645\u0639\u0643\u0648\u0633\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u062D\u0641\u0638\u0647\u0627 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "image-brightness", group: "image-editing", op: "imageBrightness", form: "imageAdjust", accept: "image/*", files: 1, title: { en: "Adjust image brightness", ar: "\u0636\u0628\u0637 \u0633\u0637\u0648\u0639 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Brighten or darken an image with a simple percentage adjustment.", ar: "\u0632\u062F \u0633\u0637\u0648\u0639 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0648 \u062E\u0641\u0651\u0636\u0647 \u0628\u0646\u0633\u0628\u0629 \u0628\u0633\u064A\u0637\u0629." } },
    { id: "image-contrast", group: "image-editing", op: "imageContrast", form: "imageAdjust", accept: "image/*", files: 1, title: { en: "Adjust image contrast", ar: "\u0636\u0628\u0637 \u062A\u0628\u0627\u064A\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Increase or reduce image contrast and export the result as a new file.", ar: "\u0627\u0631\u0641\u0639 \u062A\u0628\u0627\u064A\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0648 \u062E\u0641\u0651\u0636\u0647 \u062B\u0645 \u0635\u062F\u0651\u0631 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0643\u0645\u0644\u0641 \u062C\u062F\u064A\u062F." } },
    { id: "image-saturation", group: "image-editing", op: "imageSaturation", form: "imageAdjust", accept: "image/*", files: 1, title: { en: "Adjust image saturation", ar: "\u0636\u0628\u0637 \u062A\u0634\u0628\u0639 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Make image colors more vivid or more muted with a saturation slider.", ar: "\u0627\u062C\u0639\u0644 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0643\u062B\u0631 \u062D\u064A\u0648\u064A\u0629 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0647\u062F\u0648\u0621\u064B\u0627 \u0639\u0628\u0631 \u0636\u0628\u0637 \u0627\u0644\u062A\u0634\u0628\u0639." } },
    { id: "image-blur", group: "image-editing", op: "imageBlur", form: "imageBlur", accept: "image/*", files: 1, title: { en: "Blur an image", ar: "\u062A\u0645\u0648\u064A\u0647 \u0635\u0648\u0631\u0629" }, description: { en: "Apply a controlled Gaussian-style blur to the full image.", ar: "\u0637\u0628\u0651\u0642 \u062A\u0645\u0648\u064A\u0647\u064B\u0627 \u0646\u0627\u0639\u0645\u064B\u0627 \u0628\u062F\u0631\u062C\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062D\u0643\u0645 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629." } },
    { id: "image-sharpen", group: "image-editing", op: "imageSharpen", form: "imageAdjust", accept: "image/*", files: 1, title: { en: "Sharpen an image", ar: "\u0632\u064A\u0627\u062F\u0629 \u062D\u062F\u0629 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Apply a lightweight edge-sharpening filter to improve perceived detail.", ar: "\u0637\u0628\u0651\u0642 \u0645\u0631\u0634\u062D\u064B\u0627 \u062E\u0641\u064A\u0641\u064B\u0627 \u0644\u0632\u064A\u0627\u062F\u0629 \u0648\u0636\u0648\u062D \u0627\u0644\u062D\u0648\u0627\u0641 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0638\u0627\u0647\u0631\u0629." } },
    { id: "image-pixelate", group: "image-editing", op: "imagePixelate", form: "imagePixelate", accept: "image/*", files: 1, title: { en: "Pixelate an image", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0628\u0643\u0633\u0644\u0627\u062A" }, description: { en: "Create a pixel-art effect by reducing and enlarging the image on a canvas.", ar: "\u0623\u0646\u0634\u0626 \u062A\u0623\u062B\u064A\u0631 \u0641\u0646 \u0627\u0644\u0628\u0643\u0633\u0644 \u0639\u0628\u0631 \u062A\u0635\u063A\u064A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u062B\u0645 \u062A\u0643\u0628\u064A\u0631\u0647\u0627 \u0639\u0644\u0649 Canvas." } },
    { id: "image-rounded-corners", group: "image-editing", op: "imageRounded", form: "imageRadius", accept: "image/*", files: 1, title: { en: "Round image corners", ar: "\u062A\u062F\u0648\u064A\u0631 \u0632\u0648\u0627\u064A\u0627 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Clip image corners to a configurable radius and export a transparent PNG.", ar: "\u0627\u0642\u0635\u0635 \u0632\u0648\u0627\u064A\u0627 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0646\u0635\u0641 \u0642\u0637\u0631 \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0635\u062F\u0651\u0631\u0647\u0627 \u0628\u0635\u064A\u063A\u0629 PNG \u0634\u0641\u0627\u0641\u0629." } },
    { id: "image-border", group: "image-editing", op: "imageBorder", form: "imageBorder", accept: "image/*", files: 1, title: { en: "Add an image border", ar: "\u0625\u0636\u0627\u0641\u0629 \u0625\u0637\u0627\u0631 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629" }, description: { en: "Add a solid-color frame around an image with a chosen thickness.", ar: "\u0623\u0636\u0641 \u0625\u0637\u0627\u0631\u064B\u0627 \u0628\u0644\u0648\u0646 \u0645\u0648\u062D\u062F \u062D\u0648\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0633\u064F\u0645\u0643 \u062A\u062E\u062A\u0627\u0631\u0647." } },
    { id: "image-background-fill", group: "image-editing", op: "imageBackground", form: "imageBackground", accept: "image/*", files: 1, title: { en: "Add a background to an image", ar: "\u0625\u0636\u0627\u0641\u0629 \u062E\u0644\u0641\u064A\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629" }, description: { en: "Place a transparent image over a chosen solid-color background.", ar: "\u0636\u0639 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0641\u0648\u0642 \u062E\u0644\u0641\u064A\u0629 \u0628\u0644\u0648\u0646 \u0645\u0648\u062D\u062F \u062A\u062E\u062A\u0627\u0631\u0647." } },
    { id: "image-chroma-key", group: "image-editing", op: "imageChromaKey", form: "imageChroma", accept: "image/*", files: 1, title: { en: "Make a color transparent", ar: "\u062C\u0639\u0644 \u0644\u0648\u0646 \u0645\u062D\u062F\u062F \u0634\u0641\u0627\u0641\u064B\u0627" }, description: { en: "Remove pixels close to a chosen color using a tolerance slider; best for flat backgrounds.", ar: "\u0627\u062C\u0639\u0644 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0644\u0648\u0646 \u062A\u062E\u062A\u0627\u0631\u0647 \u0634\u0641\u0627\u0641\u0629\u061B \u0648\u062A\u0646\u0627\u0633\u0628 \u0627\u0644\u062E\u0644\u0641\u064A\u0627\u062A \u0627\u0644\u0645\u0648\u062D\u062F\u0629." } },
    { id: "image-collage", group: "image-editing", op: "imageCollage", form: "imageCollage", accept: "image/*", files: 2, title: { en: "Create a two-image collage", ar: "\u0625\u0646\u0634\u0627\u0621 \u062A\u062C\u0645\u064A\u0639\u0629 \u0645\u0646 \u0635\u0648\u0631\u062A\u064A\u0646" }, description: { en: "Combine two images side-by-side or stacked into one downloadable canvas.", ar: "\u0627\u062F\u0645\u062C \u0635\u0648\u0631\u062A\u064A\u0646 \u062C\u0646\u0628\u064B\u0627 \u0625\u0644\u0649 \u062C\u0646\u0628 \u0623\u0648 \u0625\u062D\u062F\u0627\u0647\u0645\u0627 \u0641\u0648\u0642 \u0627\u0644\u0623\u062E\u0631\u0649 \u0641\u064A \u0635\u0648\u0631\u0629 \u0648\u0627\u062D\u062F\u0629." } },
    { id: "image-contact-sheet", group: "image-editing", op: "imageContact", form: "imageContact", accept: "image/*", files: 2, title: { en: "Create an image contact sheet", ar: "\u0625\u0646\u0634\u0627\u0621 \u0644\u0648\u062D\u0629 \u0645\u0639\u0627\u064A\u0646\u0629 \u0644\u0644\u0635\u0648\u0631" }, description: { en: "Arrange selected images in a labeled grid for quick visual review.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629 \u0641\u064A \u0634\u0628\u0643\u0629 \u0645\u0639\u0646\u0648\u0646\u0629 \u0644\u062A\u0633\u0647\u064A\u0644 \u0645\u0639\u0627\u064A\u0646\u062A\u0647\u0627 \u0628\u0633\u0631\u0639\u0629." } },
    { id: "image-split-grid", group: "image-editing", op: "imageGridSplit", form: "imageGrid", accept: "image/*", files: 1, title: { en: "Split an image into a grid", ar: "\u062A\u0642\u0633\u064A\u0645 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0634\u0628\u0643\u0629" }, description: { en: "Slice an image into equal rows and columns and download the pieces in a ZIP.", ar: "\u0642\u0633\u0651\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0635\u0641\u0648\u0641 \u0648\u0623\u0639\u0645\u062F\u0629 \u0645\u062A\u0633\u0627\u0648\u064A\u0629 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u0623\u062C\u0632\u0627\u0621 \u0641\u064A ZIP." } },
    { id: "image-add-padding", group: "image-editing", op: "imagePadding", form: "imagePadding", accept: "image/*", files: 1, title: { en: "Add image padding", ar: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0633\u0627\u062D\u0629 \u062D\u0648\u0644 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Expand the canvas with a chosen background color and even padding.", ar: "\u0648\u0633\u0651\u0639 \u0645\u0633\u0627\u062D\u0629 Canvas \u0628\u0644\u0648\u0646 \u062E\u0644\u0641\u064A\u0629 \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0647\u0648\u0627\u0645\u0634 \u0645\u062A\u0633\u0627\u0648\u064A\u0629." } },
    { id: "image-tile-pattern", group: "image-editing", op: "imageTile", form: "imageTile", accept: "image/*", files: 1, title: { en: "Repeat an image as a tile pattern", ar: "\u062A\u0643\u0631\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0646\u0645\u0637 \u0645\u062A\u062A\u0627\u0628\u0639" }, description: { en: "Repeat a small image across a larger canvas to create a seamless tile pattern.", ar: "\u0643\u0631\u0651\u0631 \u0635\u0648\u0631\u0629 \u0635\u063A\u064A\u0631\u0629 \u0639\u0644\u0649 \u0645\u0633\u0627\u062D\u0629 \u0623\u0643\u0628\u0631 \u0644\u0625\u0646\u0634\u0627\u0621 \u0646\u0645\u0637 \u0645\u062A\u062A\u0627\u0628\u0639." } },
    { id: "image-batch-resize", group: "image-editing", op: "imageBatchResize", form: "imageBatch", accept: "image/*", files: 2, title: { en: "Resize and compress multiple images", ar: "\u062A\u063A\u064A\u064A\u0631 \u062D\u062C\u0645 \u0648\u0636\u063A\u0637 \u0639\u062F\u0629 \u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Resize and encode a batch of images as JPG, PNG, or WebP with selectable quality, transparency handling, and a ZIP download.", ar: "\u063A\u064A\u0651\u0631 \u062D\u062C\u0645 \u0645\u062C\u0645\u0648\u0639\u0629 \u0635\u0648\u0631 \u0648\u0627\u0636\u063A\u0637\u0647\u0627 \u0628\u0635\u064A\u063A\u0629 JPG \u0623\u0648 PNG \u0623\u0648 WebP \u0645\u0639 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062C\u0648\u062F\u0629 \u0648\u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u062A\u0646\u0632\u064A\u0644 ZIP." } },
    { id: "image-meme-maker", group: "image-editing", op: "imageMeme", form: "imageMeme", accept: "image/*", files: 1, title: { en: "Make an image meme", ar: "\u0625\u0646\u0634\u0627\u0621 \u0645\u064A\u0645 \u0645\u0646 \u0635\u0648\u0631\u0629" }, description: { en: "Add classic top and bottom caption text with a bold outline to an image.", ar: "\u0623\u0636\u0641 \u0639\u0628\u0627\u0631\u062A\u064A\u0646 \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0623\u0633\u0641\u0644\u0647\u0627 \u0628\u062E\u0637 \u0639\u0631\u064A\u0636 \u0648\u062D\u062F\u0648\u062F \u0648\u0627\u0636\u062D\u0629." } },
    { id: "video-metadata", group: "video-editing", op: "videoMetadata", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Video metadata report", ar: "\u062A\u0642\u0631\u064A\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Inspect local video duration, dimensions, frame ratio, and available playback details.", ar: "\u0627\u0641\u062D\u0635 \u0645\u062F\u0629 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0623\u0628\u0639\u0627\u062F\u0647 \u0648\u0646\u0633\u0628\u0629 \u0627\u0644\u0625\u0637\u0627\u0631 \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "video-thumbnail", group: "video-editing", op: "videoThumbnail", form: "videoTime", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Capture a video thumbnail", ar: "\u0627\u0644\u062A\u0642\u0627\u0637 \u0635\u0648\u0631\u0629 \u0645\u0635\u063A\u0631\u0629 \u0645\u0646 \u0641\u064A\u062F\u064A\u0648" }, description: { en: "Extract a still frame from a chosen timestamp and save it as a PNG image.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0625\u0637\u0627\u0631\u064B\u0627 \u062B\u0627\u0628\u062A\u064B\u0627 \u0645\u0646 \u0648\u0642\u062A \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0627\u062D\u0641\u0638\u0647 \u0643\u0635\u0648\u0631\u0629 PNG." } },
    { id: "video-contact-sheet", group: "video-editing", op: "videoContact", form: "videoContact", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Create a video contact sheet", ar: "\u0625\u0646\u0634\u0627\u0621 \u0644\u0648\u062D\u0629 \u0645\u0639\u0627\u064A\u0646\u0629 \u0644\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Capture evenly spaced frames from a clip and arrange them on one preview sheet.", ar: "\u0627\u0644\u062A\u0642\u0637 \u0625\u0637\u0627\u0631\u0627\u062A \u0645\u0648\u0632\u0639\u0629 \u0628\u0627\u0646\u062A\u0638\u0627\u0645 \u0645\u0646 \u0627\u0644\u0645\u0642\u0637\u0639 \u0648\u0631\u062A\u0651\u0628\u0647\u0627 \u0641\u064A \u0644\u0648\u062D\u0629 \u0645\u0639\u0627\u064A\u0646\u0629 \u0648\u0627\u062D\u062F\u0629." } },
    { id: "video-trim", group: "video-editing", op: "videoTrim", form: "videoTrim", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Trim a video clip", ar: "\u0642\u0635 \u0645\u0642\u0637\u0639 \u0641\u064A\u062F\u064A\u0648" }, description: { en: "Set precise start and end times and export the selected clip as WebM.", ar: "\u062D\u062F\u0651\u062F \u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u0627\u0644\u0646\u0647\u0627\u064A\u0629 \u0628\u062F\u0642\u0629 \u0648\u0635\u062F\u0651\u0631 \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0645\u062E\u062A\u0627\u0631 \u0628\u0635\u064A\u063A\u0629 WebM." } },
    { id: "video-silence", group: "video-editing", op: "videoMute", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Mute a video", ar: "\u0643\u062A\u0645 \u0635\u0648\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Remove the audio track and render a silent WebM copy of your clip.", ar: "\u0627\u062D\u0630\u0641 \u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0635\u0648\u062A\u064A \u0648\u0623\u0646\u0634\u0626 \u0646\u0633\u062E\u0629 WebM \u0635\u0627\u0645\u062A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0642\u0637\u0639." } },
    { id: "video-extract-audio", group: "video-editing", op: "videoAudio", form: "videoTrim", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Extract audio from video", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0635\u0648\u062A \u0645\u0646 \u0641\u064A\u062F\u064A\u0648" }, description: { en: "Record the source audio track as a downloadable WebM audio file.", ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0635\u0648\u062A\u064A \u0645\u0646 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0643\u0645\u0644\u0641 \u0635\u0648\u062A WebM \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0646\u0632\u064A\u0644." } },
    { id: "video-crop", group: "video-editing", op: "videoCrop", form: "videoCrop", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Crop a video frame", ar: "\u0642\u0635 \u0625\u0637\u0627\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Crop a video to a custom rectangle and render the result as a new clip.", ar: "\u0627\u0642\u0635\u0635 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 \u0645\u0633\u062A\u0637\u064A\u0644 \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0623\u0639\u062F \u0639\u0631\u0636 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0643\u0645\u0642\u0637\u0639 \u062C\u062F\u064A\u062F." } },
    { id: "video-resize-720", group: "video-editing", op: "video720", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Resize video to 720p", ar: "\u062A\u063A\u064A\u064A\u0631 \u062D\u062C\u0645 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 720p" }, description: { en: "Scale a video to fit within 1280\xD7720 while preserving its aspect ratio.", ar: "\u063A\u064A\u0651\u0631 \u062D\u062C\u0645 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0644\u064A\u0644\u0627\u0626\u0645 1280\xD7720 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0646\u0633\u0628\u0629 \u0623\u0628\u0639\u0627\u062F\u0647." } },
    { id: "video-resize-480", group: "video-editing", op: "video480", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Resize video to 480p", ar: "\u062A\u063A\u064A\u064A\u0631 \u062D\u062C\u0645 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 480p" }, description: { en: "Create a lighter 480p WebM copy that fits within 854\xD7480.", ar: "\u0623\u0646\u0634\u0626 \u0646\u0633\u062E\u0629 WebM \u0623\u062E\u0641 \u0628\u062F\u0642\u0629 480p \u0644\u0627 \u062A\u062A\u062C\u0627\u0648\u0632 854\xD7480." } },
    { id: "video-rotate-90", group: "video-editing", op: "videoRotate", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Rotate a video 90 degrees", ar: "\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 90 \u062F\u0631\u062C\u0629" }, description: { en: "Rotate every frame by 90 degrees and export a new WebM clip.", ar: "\u062F\u0648\u0651\u0631 \u0643\u0644 \u0625\u0637\u0627\u0631 90 \u062F\u0631\u062C\u0629 \u0648\u0635\u062F\u0651\u0631 \u0645\u0642\u0637\u0639 WebM \u062C\u062F\u064A\u062F\u064B\u0627." } },
    { id: "video-flip-horizontal", group: "video-editing", op: "videoFlip", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Flip a video horizontally", ar: "\u0642\u0644\u0628 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0623\u0641\u0642\u064A\u064B\u0627" }, description: { en: "Mirror each video frame horizontally and render a new clip.", ar: "\u0627\u0639\u0643\u0633 \u0643\u0644 \u0625\u0637\u0627\u0631 \u0623\u0641\u0642\u064A\u064B\u0627 \u0648\u0623\u0646\u0634\u0626 \u0646\u0633\u062E\u0629 \u062C\u062F\u064A\u062F\u0629 \u0645\u0646 \u0627\u0644\u0645\u0642\u0637\u0639." } },
    { id: "video-grayscale", group: "video-editing", op: "videoGrayscale", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Make a video grayscale", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 \u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F" }, description: { en: "Apply a grayscale filter to a video and export the processed frames.", ar: "\u0637\u0628\u0651\u0642 \u0645\u0631\u0634\u062D \u062A\u062F\u0631\u062C \u0631\u0645\u0627\u062F\u064A \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0635\u062F\u0651\u0631 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0639\u062F\u0651\u0644\u0629." } },
    { id: "video-sepia", group: "video-editing", op: "videoSepia", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Apply a sepia video effect", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u0623\u062B\u064A\u0631 \u0633\u064A\u0628\u064A\u0627 \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Give video frames a warm sepia look and export the resulting WebM.", ar: "\u0623\u0636\u0641 \u0625\u0644\u0649 \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0645\u0638\u0647\u0631 \u0633\u064A\u0628\u064A\u0627 \u062F\u0627\u0641\u0626\u064B\u0627 \u0648\u0635\u062F\u0651\u0631 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u0635\u064A\u063A\u0629 WebM." } },
    { id: "video-blur", group: "video-editing", op: "videoBlur", form: "videoEffect", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Blur a video", ar: "\u062A\u0645\u0648\u064A\u0647 \u0641\u064A\u062F\u064A\u0648" }, description: { en: "Apply a soft blur to every video frame with an adjustable radius.", ar: "\u0637\u0628\u0651\u0642 \u062A\u0645\u0648\u064A\u0647\u064B\u0627 \u0646\u0627\u0639\u0645\u064B\u0627 \u0639\u0644\u0649 \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0645\u0639 \u0636\u0628\u0637 \u062F\u0631\u062C\u0629 \u0627\u0644\u062A\u0623\u062B\u064A\u0631." } },
    { id: "video-brightness", group: "video-editing", op: "videoBrightness", form: "videoEffect", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Adjust video brightness", ar: "\u0636\u0628\u0637 \u0633\u0637\u0648\u0639 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Brighten or darken a video clip and export the rendered result.", ar: "\u0632\u062F \u0633\u0637\u0648\u0639 \u0645\u0642\u0637\u0639 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0623\u0648 \u062E\u0641\u0651\u0636\u0647 \u062B\u0645 \u0635\u062F\u0651\u0631 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629." } },
    { id: "video-contrast", group: "video-editing", op: "videoContrast", form: "videoEffect", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Adjust video contrast", ar: "\u0636\u0628\u0637 \u062A\u0628\u0627\u064A\u0646 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Increase or reduce the contrast of a clip frame by frame.", ar: "\u0627\u0631\u0641\u0639 \u062A\u0628\u0627\u064A\u0646 \u0627\u0644\u0645\u0642\u0637\u0639 \u0623\u0648 \u062E\u0641\u0651\u0636\u0647 \u0625\u0637\u0627\u0631\u064B\u0627 \u0628\u0625\u0637\u0627\u0631." } },
    { id: "video-saturation", group: "video-editing", op: "videoSaturation", form: "videoEffect", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Adjust video saturation", ar: "\u0636\u0628\u0637 \u062A\u0634\u0628\u0639 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Change the color intensity of a clip and render a new WebM file.", ar: "\u063A\u064A\u0651\u0631 \u0634\u062F\u0629 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0645\u0642\u0637\u0639 \u0648\u0623\u0646\u0634\u0626 \u0645\u0644\u0641 WebM \u062C\u062F\u064A\u062F\u064B\u0627." } },
    { id: "video-speed", group: "video-editing", op: "videoSpeed", form: "videoSpeed", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Change video playback speed", ar: "\u062A\u063A\u064A\u064A\u0631 \u0633\u0631\u0639\u0629 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Render a clip at a selected playback speed while preserving its video track.", ar: "\u0623\u0639\u062F \u0639\u0631\u0636 \u0627\u0644\u0645\u0642\u0637\u0639 \u0628\u0633\u0631\u0639\u0629 \u062A\u0634\u063A\u064A\u0644 \u062A\u062E\u062A\u0627\u0631\u0647\u0627 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0645\u0633\u0627\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648." } },
    { id: "video-watermark", group: "video-editing", op: "videoWatermark", form: "videoWatermark", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Add a text watermark to video", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0646\u0635\u064A\u0629 \u0625\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Overlay a small text watermark on every frame of a clip.", ar: "\u0623\u0636\u0641 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0646\u0635\u064A\u0629 \u0635\u063A\u064A\u0631\u0629 \u0641\u0648\u0642 \u0643\u0644 \u0625\u0637\u0627\u0631 \u0645\u0646 \u0627\u0644\u0645\u0642\u0637\u0639." } },
    { id: "video-portrait", group: "video-editing", op: "videoPortrait", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Reframe video for portrait", ar: "\u0625\u0639\u0627\u062F\u0629 \u062A\u0623\u0637\u064A\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0639\u0645\u0648\u062F\u064A\u064B\u0627" }, description: { en: "Center-crop a landscape clip to a 9:16 portrait canvas for short-form video.", ar: "\u0627\u0642\u0635\u0635 \u0627\u0644\u0645\u0642\u0637\u0639 \u0627\u0644\u0623\u0641\u0642\u064A \u0645\u0646 \u0627\u0644\u0648\u0633\u0637 \u0625\u0644\u0649 \u0625\u0637\u0627\u0631 \u0639\u0645\u0648\u062F\u064A 9:16 \u0644\u0644\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0642\u0635\u064A\u0631." } },
    { id: "video-square", group: "video-editing", op: "videoSquare", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Reframe video to square", ar: "\u0625\u0639\u0627\u062F\u0629 \u062A\u0623\u0637\u064A\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 \u0645\u0631\u0628\u0639" }, description: { en: "Center-crop a clip to a 1:1 square frame while keeping its main subject centered.", ar: "\u0627\u0642\u0635\u0635 \u0627\u0644\u0645\u0642\u0637\u0639 \u0645\u0646 \u0627\u0644\u0648\u0633\u0637 \u0625\u0644\u0649 \u0625\u0637\u0627\u0631 \u0645\u0631\u0628\u0639 1:1 \u0645\u0639 \u0625\u0628\u0642\u0627\u0621 \u0645\u0631\u0643\u0632 \u0627\u0644\u0635\u0648\u0631\u0629." } },
    { id: "video-webm-convert", group: "video-editing", op: "videoConvert", form: "videoConvert", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Convert video to WebM or MP4", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 WebM \u0623\u0648 MP4" }, description: { en: "Re-encode a browser-supported video as WebM or as MP4 when the browser supports that output codec; processing stays on your device.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 \u0641\u064A\u062F\u064A\u0648 \u064A\u062F\u0639\u0645\u0647 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0625\u0644\u0649 WebM \u0623\u0648 MP4 \u0639\u0646\u062F\u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061B \u0648\u062A\u0628\u0642\u0649 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643." } },
    { id: "video-compress", group: "video-editing", op: "videoCompress", form: "videoQuality", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Compress a video clip", ar: "\u0636\u063A\u0637 \u0645\u0642\u0637\u0639 \u0641\u064A\u062F\u064A\u0648" }, description: { en: "Re-encode a short clip at a lower recording quality to reduce its output size.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 \u0645\u0642\u0637\u0639 \u0642\u0635\u064A\u0631 \u0628\u062C\u0648\u062F\u0629 \u062A\u0633\u062C\u064A\u0644 \u0623\u0642\u0644 \u0644\u062A\u0642\u0644\u064A\u0644 \u062D\u062C\u0645 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0646\u0627\u062A\u062C." } },
    { id: "video-merge", group: "video-editing", op: "videoMerge", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 2, title: { en: "Merge two video clips", ar: "\u062F\u0645\u062C \u0645\u0642\u0637\u0639\u064A \u0641\u064A\u062F\u064A\u0648" }, description: { en: "Join two clips in sequence and export a single WebM video; the browser renders in real time.", ar: "\u0627\u062F\u0645\u062C \u0645\u0642\u0637\u0639\u064A\u0646 \u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639 \u0648\u0635\u062F\u0651\u0631\u0647\u0645\u0627 \u0643\u0641\u064A\u062F\u064A\u0648 WebM \u0648\u0627\u062D\u062F\u061B \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0641\u064A \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0641\u0639\u0644\u064A." } },
    { id: "video-split", group: "video-editing", op: "videoSplit", form: "videoSplit", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Split video into two clips", ar: "\u062A\u0642\u0633\u064A\u0645 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 \u0645\u0642\u0637\u0639\u064A\u0646" }, description: { en: "Choose a split point and export the two resulting clips in a ZIP file.", ar: "\u0627\u062E\u062A\u0631 \u0646\u0642\u0637\u0629 \u0627\u0644\u062A\u0642\u0633\u064A\u0645 \u0648\u0635\u062F\u0651\u0631 \u0627\u0644\u0645\u0642\u0637\u0639\u064A\u0646 \u0627\u0644\u0646\u0627\u062A\u062C\u064A\u0646 \u0641\u064A \u0645\u0644\u0641 ZIP." } },
    { id: "pdf-to-excel", group: "documents", op: "pdfToExcel", form: "pdfMaxPages", accept: "application/pdf,.pdf", files: 1, title: { en: "Extract PDF tables to Excel", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u062C\u062F\u0627\u0648\u0644 PDF \u0625\u0644\u0649 Excel" }, description: { en: "Extract selectable PDF text into a best-effort XLSX table; scanned pages and OCR are not supported by this extractor.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0645\u0646 PDF \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 XLSX \u062A\u0642\u0631\u064A\u0628\u064A\u061B \u0644\u0627 \u064A\u062F\u0639\u0645 \u0647\u0630\u0627 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0645\u0633\u0648\u062D\u0629 \u0636\u0648\u0626\u064A\u064B\u0627 \u0623\u0648 OCR." } },
    { id: "bank-statement-to-csv", group: "documents", op: "bankStatementToCsv", form: "pdfMaxPages", accept: "application/pdf,.pdf", files: 1, title: { en: "Bank statement PDF to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 \u0643\u0634\u0641 \u062D\u0633\u0627\u0628 PDF \u0625\u0644\u0649 CSV" }, description: { en: "Extract selectable text from a bank statement into CSV using approximate row and column detection.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0645\u0646 \u0643\u0634\u0641 \u0627\u0644\u062D\u0633\u0627\u0628 \u0625\u0644\u0649 CSV \u0645\u0639 \u0627\u0643\u062A\u0634\u0627\u0641 \u062A\u0642\u0631\u064A\u0628\u064A \u0644\u0644\u0635\u0641\u0648\u0641 \u0648\u0627\u0644\u0623\u0639\u0645\u062F\u0629." } },
    { id: "pdf-to-pptx", group: "documents", op: "pdfToPptx", form: "pdfPptx", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to PowerPoint", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 PowerPoint" }, description: { en: "Create one image-based PowerPoint slide per PDF page; text and page elements are not editable.", ar: "\u0623\u0646\u0634\u0626 \u0634\u0631\u064A\u062D\u0629 PowerPoint \u0643\u0635\u0648\u0631\u0629 \u0644\u0643\u0644 \u0635\u0641\u062D\u0629 PDF\u061B \u0644\u0627 \u064A\u0643\u0648\u0646 \u0627\u0644\u0646\u0635 \u0648\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0635\u0641\u062D\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062D\u0631\u064A\u0631." } },
    { id: "heic-to-jpg", group: "image-editing", op: "heicToJpg", form: "jpegQuality", accept: ".heic,.heif,image/heic,image/heif", files: 1, title: { en: "HEIC to JPG", ar: "\u062A\u062D\u0648\u064A\u0644 HEIC \u0625\u0644\u0649 JPG" }, description: { en: "Convert HEIC or HEIF photos to JPEG locally in the browser.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631 HEIC \u0623\u0648 HEIF \u0625\u0644\u0649 JPEG \u0645\u062D\u0644\u064A\u064B\u0627 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "video-to-gif", group: "video-editing", op: "videoToGif", form: "videoGif", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Convert a short video to GIF", ar: "\u062A\u062D\u0648\u064A\u0644 \u0641\u064A\u062F\u064A\u0648 \u0642\u0635\u064A\u0631 \u0625\u0644\u0649 GIF" }, description: { en: "Create an animated GIF from a short browser-supported video clip with frame and size limits.", ar: "\u0623\u0646\u0634\u0626 GIF \u0645\u062A\u062D\u0631\u0643\u064B\u0627 \u0645\u0646 \u0641\u064A\u062F\u064A\u0648 \u0642\u0635\u064A\u0631 \u064A\u062F\u0639\u0645\u0647 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0639 \u062D\u062F\u0648\u062F \u0644\u0639\u062F\u062F \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u062D\u062C\u0645." } },
    { id: "mp3-to-wav", group: "audio-editing", op: "mp3ToWav", form: "none", accept: "audio/mpeg,.mp3", files: 1, title: { en: "MP3 to WAV", ar: "\u062A\u062D\u0648\u064A\u0644 MP3 \u0625\u0644\u0649 WAV" }, description: { en: "Decode supported MP3 audio in your browser and export uncompressed PCM WAV.", ar: "\u0641\u0643 \u062A\u0631\u0645\u064A\u0632 \u0635\u0648\u062A MP3 \u0627\u0644\u0645\u062F\u0639\u0648\u0645 \u0641\u064A \u0645\u062A\u0635\u0641\u062D\u0643 \u0648\u0635\u062F\u0651\u0631\u0647 \u0628\u0635\u064A\u063A\u0629 PCM WAV \u063A\u064A\u0631 \u0627\u0644\u0645\u0636\u063A\u0648\u0637\u0629." } },
    { id: "m4a-to-mp3", group: "audio-editing", op: "m4aToMp3", form: "none", accept: "audio/mp4,.m4a,.mp4", files: 1, title: { en: "M4A to MP3", ar: "\u062A\u062D\u0648\u064A\u0644 M4A \u0625\u0644\u0649 MP3" }, description: { en: "Decode browser-supported M4A audio and encode it as MP3 locally.", ar: "\u0641\u0643 \u062A\u0631\u0645\u064A\u0632 \u0635\u0648\u062A M4A \u0627\u0644\u0630\u064A \u064A\u062F\u0639\u0645\u0647 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062B\u0645 \u062A\u0631\u0645\u064A\u0632\u0647 \u0628\u0635\u064A\u063A\u0629 MP3 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "mp4-to-mp3", group: "audio-editing", op: "videoToMp3", form: "none", accept: "video/mp4,.mp4", files: 1, title: { en: "MP4 to MP3", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C MP3 \u0645\u0646 MP4" }, description: { en: "Capture the audio track from a supported MP4 and encode it as MP3; this does not transcode video.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0635\u0648\u062A\u064A \u0645\u0646 MP4 \u0645\u062F\u0639\u0648\u0645 \u0648\u0631\u0645\u0651\u0632\u0647 \u0643\u0640 MP3\u061B \u0644\u0627 \u062A\u062D\u0648\u0651\u0644 \u0647\u0630\u0647 \u0627\u0644\u0623\u062F\u0627\u0629 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0646\u0641\u0633\u0647." } },
    { id: "audio-cutter", group: "audio-editing", op: "audioCutter", form: "audioTrim", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm", files: 1, title: { en: "Audio cutter", ar: "\u0642\u0635 \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Select a start and end time and save the chosen audio segment as PCM WAV.", ar: "\u062D\u062F\u0651\u062F \u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u0627\u0644\u0646\u0647\u0627\u064A\u0629 \u0648\u0627\u062D\u0641\u0638 \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0635\u0648\u062A\u064A \u0627\u0644\u0645\u062E\u062A\u0627\u0631 \u0628\u0635\u064A\u063A\u0629 PCM WAV." } },
    { id: "audio-compressor", group: "audio-editing", op: "audioCompressor", form: "audioCompressor", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm", files: 1, title: { en: "Audio dynamic-range compressor", ar: "\u0636\u0627\u063A\u0637 \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u062F\u064A\u0646\u0627\u0645\u064A\u0643\u064A \u0644\u0644\u0635\u0648\u062A" }, description: { en: "Apply a configurable Web Audio dynamics compressor and export the result as PCM WAV.", ar: "\u0637\u0628\u0651\u0642 \u0636\u0627\u063A\u0637 \u062F\u064A\u0646\u0627\u0645\u064A\u0643\u064A\u0627\u062A Web Audio \u0628\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0636\u0628\u0637 \u0648\u0635\u062F\u0651\u0631 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u0635\u064A\u063A\u0629 PCM WAV." } },
    { id: "audio-frequency-filter", group: "audio-editing", op: "audioNoiseFilter", form: "audioFilter", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm", files: 1, title: { en: "Audio frequency filter", ar: "\u0645\u0631\u0634\u062D \u062A\u0631\u062F\u062F\u0627\u062A \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Reduce selected low and high frequencies with a simple high-pass and low-pass filter; this is not AI noise removal.", ar: "\u062E\u0641\u0651\u0641 \u062A\u0631\u062F\u062F\u0627\u062A \u0645\u0646\u062E\u0641\u0636\u0629 \u0648\u0639\u0627\u0644\u064A\u0629 \u062A\u062E\u062A\u0627\u0631\u0647\u0627 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u0631\u0634\u062D\u064A \u062A\u0645\u0631\u064A\u0631 \u0628\u0633\u064A\u0637\u064A\u0646\u061B \u0647\u0630\u0647 \u0644\u064A\u0633\u062A \u0625\u0632\u0627\u0644\u0629 \u0636\u0648\u0636\u0627\u0621 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A." } },
    { id: "arabic-english-ocr", group: "ocr", op: "ocrLocal", form: "ocrLanguage", accept: "image/*,application/pdf,.pdf,.jpg,.jpeg,.png,.webp,.bmp,.tif,.tiff", files: 1, title: { en: "Arabic and English image/PDF OCR", ar: "OCR \u0639\u0631\u0628\u064A \u0648\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0644\u0644\u0635\u0648\u0631 \u0648PDF" }, description: { en: "Recognize Arabic, English, or mixed text from images and scanned PDF pages; output is plain text without table layout.", ar: "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0623\u0648 \u0643\u0644\u064A\u0647\u0645\u0627 \u0641\u064A \u0627\u0644\u0635\u0648\u0631 \u0648\u0635\u0641\u062D\u0627\u062A PDF \u0627\u0644\u0645\u0645\u0633\u0648\u062D\u0629\u061B \u0627\u0644\u0646\u0627\u062A\u062C \u0646\u0635 \u0639\u0627\u062F\u064A \u062F\u0648\u0646 \u0628\u0646\u064A\u0629 \u0627\u0644\u062C\u062F\u0627\u0648\u0644." } },
    { id: "dxf-to-svg", group: "cad-3d", op: "dxfToSvg", form: "none", accept: ".dxf,application/dxf,image/vnd.dxf", files: 1, title: { en: "DXF drawing to SVG", ar: "\u062A\u062D\u0648\u064A\u0644 \u0631\u0633\u0645 DXF \u0625\u0644\u0649 SVG" }, description: { en: "Convert supported 2D DXF entities to a scalable SVG preview; DWG, STEP, and many advanced entities are not supported.", ar: "\u062D\u0648\u0651\u0644 \u0643\u064A\u0627\u0646\u0627\u062A DXF \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 \u0645\u0639\u0627\u064A\u0646\u0629 SVG\u061B \u0644\u0627 \u064A\u062F\u0639\u0645 DWG \u0623\u0648 STEP \u0623\u0648 \u0643\u062B\u064A\u0631\u064B\u0627 \u0645\u0646 \u0627\u0644\u0643\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0642\u062F\u0645\u0629." } },
    { id: "3d-model-converter", group: "cad-3d", op: "modelConvert", form: "modelFormat", accept: ".glb,.gltf,.fbx,.obj,.stl,model/gltf-binary,model/gltf+json,model/stl,application/octet-stream", files: 1, title: { en: "3D model converter", ar: "\u0645\u062D\u0648\u0644 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F" }, description: { en: "Convert supported GLB, self-contained GLTF, FBX, OBJ, and STL geometry to GLB, OBJ, or STL; materials and animation support varies.", ar: "\u062D\u0648\u0651\u0644 \u0647\u0646\u062F\u0633\u0629 GLB \u0648GLTF \u0630\u0627\u062A\u064A \u0627\u0644\u0645\u0648\u0627\u0631\u062F \u0648FBX \u0648OBJ \u0648STL \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 GLB \u0623\u0648 OBJ \u0623\u0648 STL\u061B \u0648\u064A\u062E\u062A\u0644\u0641 \u062F\u0639\u0645 \u0627\u0644\u062E\u0627\u0645\u0627\u062A \u0648\u0627\u0644\u0623\u0646\u064A\u0645\u064A\u0634\u0646." } },
    { id: "currency-converter", group: "currency-tools", op: "currencyConverter", form: "currencyPair", accept: "", files: 0, title: { en: "Currency converter", ar: "\u0645\u062D\u0648\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u062A" }, description: { en: "Convert an amount using a public reference exchange rate and see the rate date and source.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0628\u0644\u063A\u064B\u0627 \u0628\u0633\u0639\u0631 \u0635\u0631\u0641 \u0645\u0631\u062C\u0639\u064A \u0639\u0627\u0645 \u0648\u0627\u0639\u0631\u0636 \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0633\u0639\u0631 \u0648\u0645\u0635\u062F\u0631\u0647." } },
    { id: "json-to-xml", group: "developer-tools", op: "jsonToXml", form: "jsonXml", accept: "", files: 0, title: { en: "JSON to XML converter", ar: "\u062A\u062D\u0648\u064A\u0644 JSON \u0625\u0644\u0649 XML" }, description: { en: "Convert valid JSON values and arrays to escaped, readable XML locally.", ar: "\u062D\u0648\u0651\u0644 \u0642\u064A\u0645 \u0648\u0645\u0635\u0641\u0648\u0641\u0627\u062A JSON \u0627\u0644\u0635\u0627\u0644\u062D\u0629 \u0625\u0644\u0649 XML \u0645\u0646\u0633\u0642 \u0648\u0622\u0645\u0646 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "html-formatter", group: "developer-tools", op: "htmlFormatter", form: "textInput", accept: "", files: 0, title: { en: "HTML formatter", ar: "\u0645\u0646\u0633\u0642 HTML" }, description: { en: "Indent HTML markup locally with lightweight tag-aware formatting; this is not a full HTML validator.", ar: "\u0646\u0633\u0651\u0642 \u0625\u0632\u0627\u062D\u0627\u062A HTML \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u062A\u0646\u0633\u064A\u0642 \u064A\u0631\u0627\u0639\u064A \u0627\u0644\u0648\u0633\u0648\u0645\u061B \u0647\u0630\u0647 \u0627\u0644\u0623\u062F\u0627\u0629 \u0644\u064A\u0633\u062A \u0645\u062F\u0642\u0642 HTML \u0643\u0627\u0645\u0644\u064B\u0627." } },
    { id: "css-minifier", group: "developer-tools", op: "cssMinifier", form: "textInput", accept: "", files: 0, title: { en: "CSS minifier", ar: "\u062A\u0635\u063A\u064A\u0631 CSS" }, description: { en: "Remove comments and redundant whitespace from CSS while preserving quoted strings.", ar: "\u0623\u0632\u0644 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0648\u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0627\u0644\u0632\u0627\u0626\u062F\u0629 \u0645\u0646 CSS \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u0645\u062D\u0627\u0637\u0629 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0642\u062A\u0628\u0627\u0633." } },
    { id: "sql-formatter", group: "developer-tools", op: "sqlFormatter", form: "textInput", accept: "", files: 0, title: { en: "SQL formatter", ar: "\u0645\u0646\u0633\u0642 SQL" }, description: { en: "Apply basic readable SQL indentation locally; the output is not validated or executed.", ar: "\u0637\u0628\u0651\u0642 \u062A\u0646\u0633\u064A\u0642\u064B\u0627 \u0623\u0633\u0627\u0633\u064A\u064B\u0627 \u0645\u0642\u0631\u0648\u0621\u064B\u0627 \u0644\u0640SQL \u0645\u062D\u0644\u064A\u064B\u0627\u061B \u0644\u0627 \u064A\u062C\u0631\u064A \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0646\u0627\u062A\u062C \u0623\u0648 \u062A\u0646\u0641\u064A\u0630\u0647." } },
    { id: "qr-code-generator", group: "generators", op: "qrGenerator", form: "qrGenerator", accept: "", files: 0, title: { en: "QR code generator", ar: "\u0645\u0648\u0644\u062F \u0631\u0645\u0632 QR" }, description: { en: "Create a QR code as a local SVG file without sending its contents to a server.", ar: "\u0623\u0646\u0634\u0626 \u0631\u0645\u0632 QR \u0643\u0645\u0644\u0641 SVG \u0645\u062D\u0644\u064A \u062F\u0648\u0646 \u0625\u0631\u0633\u0627\u0644 \u0645\u062D\u062A\u0648\u0627\u0647 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645." } },
    { id: "barcode-generator", group: "generators", op: "barcodeGenerator", form: "barcodeGenerator", accept: "", files: 0, title: { en: "Code 128B barcode generator", ar: "\u0645\u0648\u0644\u062F \u0628\u0627\u0631\u0643\u0648\u062F Code 128B" }, description: { en: "Generate a standards-based Code 128B barcode as SVG for printable ASCII text.", ar: "\u0623\u0646\u0634\u0626 \u0628\u0627\u0631\u0643\u0648\u062F Code 128B \u0628\u0635\u064A\u063A\u0629 SVG \u0644\u0646\u0635 ASCII \u0642\u0627\u0628\u0644 \u0644\u0644\u0637\u0628\u0627\u0639\u0629." } },
    { id: "invoice-generator", group: "generators", op: "invoiceGenerator", form: "invoiceGenerator", accept: "", files: 0, title: { en: "Printable invoice generator", ar: "\u0645\u0648\u0644\u062F \u0641\u0627\u062A\u0648\u0631\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629" }, description: { en: "Create a self-contained HTML invoice with line items, tax, and totals for printing or saving as PDF.", ar: "\u0623\u0646\u0634\u0626 \u0641\u0627\u062A\u0648\u0631\u0629 HTML \u0645\u0643\u062A\u0641\u064A\u0629 \u0630\u0627\u062A\u064A\u064B\u0627 \u062A\u062A\u0636\u0645\u0646 \u0627\u0644\u0628\u0646\u0648\u062F \u0648\u0627\u0644\u0636\u0631\u064A\u0628\u0629 \u0648\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0644\u0644\u0637\u0628\u0627\u0639\u0629 \u0623\u0648 \u0627\u0644\u062D\u0641\u0638 PDF." } },
    { id: "voice-recorder", group: "audio-editing", op: "voiceRecorder", form: "none", accept: "", files: 0, title: { en: "Voice recorder", ar: "\u0645\u0633\u062C\u0644 \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Record, pause, preview, and download a microphone voice note locally as browser-supported audio; no upload or server is used.", ar: "\u0633\u062C\u0651\u0644 \u0645\u0644\u0627\u062D\u0638\u0629 \u0635\u0648\u062A\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0648\u0623\u0648\u0642\u0641\u0647\u0627 \u0645\u0624\u0642\u062A\u064B\u0627 \u0648\u0627\u0633\u062A\u0645\u0639 \u0625\u0644\u064A\u0647\u0627 \u0648\u0646\u0632\u0651\u0644\u0647\u0627 \u0628\u0635\u064A\u063A\u0629 \u064A\u062F\u0639\u0645\u0647\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u062F\u0648\u0646 \u0631\u0641\u0639 \u0623\u0648 \u062E\u0627\u062F\u0645." } },
    { id: "resume-generator", group: "generators", op: "resumeGenerator", form: "resumeGenerator", accept: "", files: 0, title: { en: "Printable resume generator", ar: "\u0645\u0648\u0644\u062F \u0633\u064A\u0631\u0629 \u0630\u0627\u062A\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629" }, description: { en: "Build a simple resume draft as printable HTML with contact, experience, education, and skills sections.", ar: "\u0623\u0646\u0634\u0626 \u0645\u0633\u0648\u062F\u0629 \u0633\u064A\u0631\u0629 \u0630\u0627\u062A\u064A\u0629 \u0628\u0633\u064A\u0637\u0629 \u0628\u0635\u064A\u063A\u0629 HTML \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629\u060C \u062A\u0634\u0645\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0648\u0627\u0644\u062E\u0628\u0631\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0648\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A." } },
    { id: "ai-image-upscaler", group: "image-editing", op: "imageUpscale", form: "none", accept: "image/*,.jpg,.jpeg,.png,.webp", files: 1, title: { en: "AI image upscaler (2\xD7)", ar: "\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0635\u0648\u0631 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A (2\xD7)" }, description: { en: "Upscale a supported image by 2\xD7 with an ESRGAN model running locally in your browser; the first use downloads the model. Limited to 20 MB and 4096 px output dimensions.", ar: "\u0643\u0628\u0651\u0631 \u0635\u0648\u0631\u0629 \u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 \u0627\u0644\u0636\u0639\u0641 \u0628\u0646\u0645\u0648\u0630\u062C ESRGAN \u064A\u0639\u0645\u0644 \u0645\u062D\u0644\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u064A\u064F\u0646\u0632\u0651\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0639\u0646\u062F \u0623\u0648\u0644 \u0627\u0633\u062A\u062E\u062F\u0627\u0645. \u0627\u0644\u062D\u062F 20 \u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A \u06484096 \u0628\u0643\u0633\u0644 \u0644\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "speech-to-text", group: "audio-editing", op: "speechToText", form: "none", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm,.flac", files: 1, title: { en: "Speech to text with subtitles", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0643\u0644\u0627\u0645 \u0625\u0644\u0649 \u0646\u0635 \u0648\u062A\u0631\u062C\u0645\u0629 \u0646\u0635\u064A\u0629" }, description: { en: "Transcribe Arabic, English, and other supported speech locally with Whisper tiny, then download timestamped SRT and VTT subtitles. First use downloads the public model; review the machine-generated transcript.", ar: "\u0641\u0631\u0651\u063A \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u0644\u063A\u0627\u062A \u0623\u062E\u0631\u0649 \u064A\u062F\u0639\u0645\u0647\u0627 Whisper tiny \u0645\u062D\u0644\u064A\u064B\u0627\u060C \u062B\u0645 \u0646\u0632\u0651\u0644 \u062A\u0631\u062C\u0645\u0629 \u0646\u0635\u064A\u0629 \u0645\u0624\u0642\u062A\u0629 \u0628\u0635\u064A\u063A\u062A\u064A SRT \u0648VTT. \u064A\u0646\u0632\u0651\u0644 \u0623\u0648\u0644 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0639\u0627\u0645\u061B \u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u0641\u0631\u064A\u063A \u0627\u0644\u0622\u0644\u064A." } },
    { id: "pdf-protect-password", group: "documents", op: "pdfProtect", form: "pdfProtect", accept: "application/pdf,.pdf", files: 1, title: { en: "Protect PDF with a password", ar: "\u062D\u0645\u0627\u064A\u0629 PDF \u0628\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631" }, description: { en: "Encrypt a PDF locally with AES-256 and a password you choose. Rewriting a PDF may invalidate existing digital signatures.", ar: "\u0634\u0641\u0651\u0631 \u0645\u0644\u0641 PDF \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 AES-256 \u0648\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062A\u062E\u062A\u0627\u0631\u0647\u0627. \u0642\u062F \u062A\u0624\u062F\u064A \u0625\u0639\u0627\u062F\u0629 \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0644\u0641 \u0625\u0644\u0649 \u0625\u0628\u0637\u0627\u0644 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629." } },
    { id: "pdf-unlock-password", group: "documents", op: "pdfUnlock", form: "pdfUnlock", accept: "application/pdf,.pdf", files: 1, title: { en: "Unlock a PDF with its password", ar: "\u0641\u062A\u062D PDF \u0628\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631\u0647" }, description: { en: "Remove PDF encryption locally after you enter the correct password. Rewriting a PDF may invalidate existing digital signatures.", ar: "\u0623\u0632\u0644 \u062A\u0634\u0641\u064A\u0631 PDF \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0639\u062F \u0625\u062F\u062E\u0627\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u0635\u062D\u064A\u062D\u0629. \u0642\u062F \u062A\u0624\u062F\u064A \u0625\u0639\u0627\u062F\u0629 \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0644\u0641 \u0625\u0644\u0649 \u0625\u0628\u0637\u0627\u0644 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629." } }
  ]
};

// client/src/lib/second-tool-catalog.ts
var P = (en, ar) => ({ en, ar });
var text = (key, en, ar, value = "", placeholder) => ({ key, label: P(en, ar), type: "text", defaultValue: value, placeholder });
var area = (key, en, ar, value = "", placeholder) => ({ key, label: P(en, ar), type: "textarea", defaultValue: value, placeholder });
var number = (key, en, ar, value, min = 0, max = 1e5, step = 1) => ({ key, label: P(en, ar), type: "number", defaultValue: value, min, max, step });
var color = (key, en, ar, value = "#ffffff") => ({ key, label: P(en, ar), type: "color", defaultValue: value });
var password = (key, en, ar, autoComplete) => ({ key, label: P(en, ar), type: "password", defaultValue: "", autoComplete });
var select = (key, en, ar, options, value = options[0]?.[0] ?? "") => ({ key, label: P(en, ar), type: "select", defaultValue: value, options: options.map(([v, a, b]) => ({ value: v, label: P(a, b) })) });
var angleOptions = [["90", "90\xB0 clockwise", "90\xB0 \u0645\u0639 \u0639\u0642\u0627\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0629"], ["180", "180\xB0", "180\xB0"], ["270", "270\xB0 clockwise", "270\xB0 \u0645\u0639 \u0639\u0642\u0627\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0629"]];
var positionOptions = [["bottom-right", "Bottom right", "\u0623\u0633\u0641\u0644 \u0627\u0644\u064A\u0645\u064A\u0646"], ["bottom-left", "Bottom left", "\u0623\u0633\u0641\u0644 \u0627\u0644\u064A\u0633\u0627\u0631"], ["top-right", "Top right", "\u0623\u0639\u0644\u0649 \u0627\u0644\u064A\u0645\u064A\u0646"], ["top-left", "Top left", "\u0623\u0639\u0644\u0649 \u0627\u0644\u064A\u0633\u0627\u0631"], ["center", "Center", "\u0627\u0644\u0648\u0633\u0637"]];
var formProfiles = {
  none: [],
  renderPages: [text("pages", "Pages to render", "\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062A\u062D\u0648\u064A\u0644\u0647\u0627", "all", P("e.g. 1-3,5 or all", "\u0645\u062B\u0627\u0644: 1-3\u060C5 \u0623\u0648 all")), select("scale", "Render scale", "\u062F\u0642\u0629 \u0627\u0644\u0639\u0631\u0636", [["1", "Standard (1\xD7)", "\u0642\u064A\u0627\u0633\u064A\u0629 (1\xD7)"], ["1.5", "High (1.5\xD7)", "\u0645\u0631\u062A\u0641\u0639\u0629 (1.5\xD7)"], ["2", "Very high (2\xD7)", "\u0639\u0627\u0644\u064A\u0629 \u062C\u062F\u064B\u0627 (2\xD7)"]], "1.5")],
  splitPages: [area("groups", "Page groups (separate with semicolons)", "\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A (\u0627\u0641\u0635\u0644 \u0628\u064A\u0646\u0647\u0627 \u0628\u0641\u0627\u0635\u0644\u0629 \u0645\u0646\u0642\u0648\u0637\u0629)", "", P("1-3; 4-7; 8-end", "1-3\u061B 4-7\u061B 8-end"))],
  pageList: [text("pages", "Page numbers", "\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A", "1", P("e.g. 1,3-5", "\u0645\u062B\u0627\u0644: 1\u060C3-5"))],
  pageOrder: [text("order", "New page order", "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062C\u062F\u064A\u062F", "1,2,3", P("List every page once, e.g. 3,1,2", "\u0627\u0643\u062A\u0628 \u0643\u0644 \u0635\u0641\u062D\u0629 \u0645\u0631\u0629\u060C \u0645\u062B\u0627\u0644: 3\u060C1\u060C2"))],
  duplicatePages: [number("copies", "Copies of each page", "\u0639\u062F\u062F \u0646\u0633\u062E \u0643\u0644 \u0635\u0641\u062D\u0629", "2", 2, 100)],
  pageNumbers: [number("start", "Starting number", "\u0631\u0642\u0645 \u0627\u0644\u0628\u062F\u0627\u064A\u0629", "1", 1, 999999), number("fontSize", "Font size", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637", "12", 6, 36), select("position", "Position", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right")],
  batesNumbering: [text("prefix", "Bates prefix", "\u0628\u0627\u062F\u0626\u0629 Bates", "BMO-"), number("start", "Starting number", "\u0631\u0642\u0645 \u0627\u0644\u0628\u062F\u0627\u064A\u0629", "1", 1, 999999999), number("digits", "Minimum digits", "\u0639\u062F\u062F \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u062F\u0646\u0649", "6", 1, 20), text("format", "Format ({prefix}, {number})", "\u0627\u0644\u062A\u0646\u0633\u064A\u0642 ({prefix}\u060C {number})", "{prefix}{number}"), number("fontSize", "Font size", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637", "10", 6, 36), select("position", "Position", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right")],
  watermark: [text("watermark", "Watermark text", "\u0646\u0635 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0627\u0626\u064A\u0629", "DRAFT"), number("opacity", "Opacity (%)", "\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 (%)", "22", 5, 60), number("fontSize", "Font size", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637", "48", 12, 100)],
  headerFooter: [text("header", "Header text (optional)", "\u0646\u0635 \u0627\u0644\u062A\u0631\u0648\u064A\u0633\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), text("footer", "Footer text (optional)", "\u0646\u0635 \u0627\u0644\u062A\u0630\u064A\u064A\u0644 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), select("numberPages", "Add page number to footer", "\u0625\u0636\u0627\u0641\u0629 \u0631\u0642\u0645 \u0627\u0644\u0635\u0641\u062D\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0630\u064A\u064A\u0644", [["no", "No", "\u0644\u0627"], ["yes", "Yes", "\u0646\u0639\u0645"]], "no")],
  blankPages: [number("beforePage", "Insert before page number", "\u0623\u062F\u0631\u062C \u0642\u0628\u0644 \u0631\u0642\u0645 \u0627\u0644\u0635\u0641\u062D\u0629", "1", 1, 1e5), number("count", "Blank pages to insert", "\u0639\u062F\u062F \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0641\u0627\u0631\u063A\u0629", "1", 1, 20)],
  pdfMargins: [number("margin", "Crop margin (PDF points)", "\u0645\u0642\u062F\u0627\u0631 \u0627\u0644\u0642\u0635 (\u0646\u0642\u0627\u0637 PDF)", "24", 0, 300)],
  pdfMetadata: [text("title", "Title", "\u0627\u0644\u0639\u0646\u0648\u0627\u0646"), text("author", "Author", "\u0627\u0644\u0645\u0624\u0644\u0641"), text("subject", "Subject", "\u0627\u0644\u0645\u0648\u0636\u0648\u0639"), text("keywords", "Keywords (comma-separated)", "\u0643\u0644\u0645\u0627\u062A \u0645\u0641\u062A\u0627\u062D\u064A\u0629 (\u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0641\u0648\u0627\u0635\u0644)")],
  pdfFormValues: [area("values", "Field values as JSON", "\u0642\u064A\u0645 \u0627\u0644\u062D\u0642\u0648\u0644 \u0628\u0635\u064A\u063A\u0629 JSON", "{}", P('{"field-name":"value"}', '{"\u0627\u0633\u0645-\u0627\u0644\u062D\u0642\u0644":"\u0627\u0644\u0642\u064A\u0645\u0629"}'))],
  pdfQuality: [select("scale", "Render scale", "\u062F\u0642\u0629 \u0627\u0644\u0639\u0631\u0636", [["0.7", "Low (smaller)", "\u0645\u0646\u062E\u0641\u0636\u0629 (\u0623\u0635\u063A\u0631)"], ["1", "Balanced", "\u0645\u062A\u0648\u0627\u0632\u0646\u0629"], ["1.4", "High (larger)", "\u0645\u0631\u062A\u0641\u0639\u0629 (\u0623\u0643\u0628\u0631)"]], "0.7"), number("quality", "JPEG quality (%)", "\u062C\u0648\u062F\u0629 JPEG (%)", "72", 25, 95)],
  pdfProtect: [password("password", "New PDF password", "\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 PDF \u0627\u0644\u062C\u062F\u064A\u062F\u0629", "new-password"), password("confirmPassword", "Confirm password", "\u062A\u0623\u0643\u064A\u062F \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", "new-password")],
  pdfUnlock: [password("password", "Current PDF password", "\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 PDF \u0627\u0644\u062D\u0627\u0644\u064A\u0629", "current-password")],
  textInput: [area("text", "Text to convert", "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062A\u062D\u0648\u064A\u0644\u0647", "", P("Paste or type your content here\u2026", "\u0627\u0644\u0635\u0642 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0623\u0648 \u0627\u0643\u062A\u0628\u0647 \u0647\u0646\u0627\u2026"))],
  sheetName: [text("sheet", "Worksheet name (blank = first sheet)", "\u0627\u0633\u0645 \u0627\u0644\u0648\u0631\u0642\u0629 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0623\u0648\u0644\u0649)")],
  splitRows: [number("rowsPerFile", "Rows per output file", "\u0639\u062F\u062F \u0627\u0644\u0635\u0641\u0648\u0641 \u0641\u064A \u0643\u0644 \u0645\u0644\u0641", "500", 1, 1e5)],
  csvFilter: [text("filterColumn", "Filter column heading (optional)", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0627\u0644\u062A\u0635\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), text("contains", "Keep rows containing (optional)", "\u0627\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062A\u064A \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), text("sortColumn", "Sort by column heading (optional)", "\u0631\u062A\u0651\u0628 \u062D\u0633\u0628 \u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), select("sortDirection", "Sort direction", "\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u062A\u0631\u062A\u064A\u0628", [["asc", "A to Z / low to high", "\u0623 \u0625\u0644\u0649 \u064A / \u062A\u0635\u0627\u0639\u062F\u064A"], ["desc", "Z to A / high to low", "\u064A \u0625\u0644\u0649 \u0623 / \u062A\u0646\u0627\u0632\u0644\u064A"]], "asc")],
  imageCrop: [number("x", "Left (px)", "\u0645\u0646 \u0627\u0644\u064A\u0633\u0627\u0631 (\u0628\u0643\u0633\u0644)", "0"), number("y", "Top (px)", "\u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649 (\u0628\u0643\u0633\u0644)", "0"), number("width", "Crop width (px; 0 = full)", "\u0639\u0631\u0636 \u0627\u0644\u0642\u0635 (\u0628\u0643\u0633\u0644\u061B 0 = \u0643\u0627\u0645\u0644)", "0"), number("height", "Crop height (px; 0 = full)", "0 = \u0643\u0627\u0645\u0644", "0")],
  imageRotate: [select("angle", "Rotation", "\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u062A\u062F\u0648\u064A\u0631", angleOptions, "90")],
  imageFlip: [select("axis", "Flip direction", "\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0642\u0644\u0628", [["horizontal", "Horizontal", "\u0623\u0641\u0642\u064A"], ["vertical", "Vertical", "\u0639\u0645\u0648\u062F\u064A"]])],
  imageWatermark: [text("text", "Watermark text", "\u0646\u0635 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0627\u0626\u064A\u0629", "\xA9"), color("color", "Text color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635", "#ffffff"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "36", 8, 160), select("position", "Placement", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions)],
  imageText: [area("text", "Caption", "\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0627\u0644\u0646\u0635\u064A", "", P("Type your caption", "\u0627\u0643\u062A\u0628 \u062A\u0639\u0644\u064A\u0642\u0643")), color("color", "Text color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635", "#ffffff"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "42", 10, 180), select("position", "Placement", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right")],
  imageAdjust: [number("amount", "Effect amount", "\u0642\u0648\u0629 \u0627\u0644\u062A\u0623\u062B\u064A\u0631", "1.2", 0, 3, 0.1)],
  imageBlur: [number("radius", "Blur radius (px)", "\u0646\u0635\u0641 \u0642\u0637\u0631 \u0627\u0644\u062A\u0645\u0648\u064A\u0647 (\u0628\u0643\u0633\u0644)", "5", 1, 30)],
  imagePixelate: [number("block", "Pixel block size", "\u062D\u062C\u0645 \u0643\u062A\u0644\u0629 \u0627\u0644\u0628\u0643\u0633\u0644", "12", 2, 80)],
  imageRadius: [number("radius", "Corner radius (px)", "\u0646\u0635\u0641 \u0642\u0637\u0631 \u0627\u0644\u0632\u0627\u0648\u064A\u0629 (\u0628\u0643\u0633\u0644)", "40", 0, 500)],
  imageBorder: [number("thickness", "Border thickness (px)", "\u0633\u064F\u0645\u0643 \u0627\u0644\u0625\u0637\u0627\u0631 (\u0628\u0643\u0633\u0644)", "24", 1, 500), color("color", "Border color", "\u0644\u0648\u0646 \u0627\u0644\u0625\u0637\u0627\u0631", "#2563eb")],
  imageBackground: [color("color", "Background color", "\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#ffffff")],
  imageChroma: [color("color", "Color to make transparent", "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0639\u0644\u0647 \u0634\u0641\u0627\u0641\u064B\u0627", "#00ff00"), number("tolerance", "Color tolerance", "\u0647\u0627\u0645\u0634 \u0627\u0644\u0644\u0648\u0646", "45", 0, 180)],
  imageCollage: [select("layout", "Layout", "\u0627\u0644\u062A\u062E\u0637\u064A\u0637", [["side", "Side by side", "\u062C\u0646\u0628\u064B\u0627 \u0625\u0644\u0649 \u062C\u0646\u0628"], ["stack", "Stacked", "\u0641\u0648\u0642 \u0628\u0639\u0636\u0647\u0645\u0627"]]), number("gap", "Gap (px)", "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 (\u0628\u0643\u0633\u0644)", "12", 0, 200), color("background", "Background", "\u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#ffffff")],
  imageContact: [number("columns", "Columns", "\u0627\u0644\u0623\u0639\u0645\u062F\u0629", "3", 1, 8), number("thumbWidth", "Thumbnail width (px)", "\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0635\u063A\u0631\u0629 (\u0628\u0643\u0633\u0644)", "240", 80, 1e3)],
  imageGrid: [number("rows", "Rows", "\u0627\u0644\u0635\u0641\u0648\u0641", "2", 1, 12), number("columns", "Columns", "\u0627\u0644\u0623\u0639\u0645\u062F\u0629", "2", 1, 12)],
  imagePadding: [number("padding", "Padding (px)", "\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0625\u0636\u0627\u0641\u064A\u0629 (\u0628\u0643\u0633\u0644)", "40", 0, 500), color("color", "Canvas color", "\u0644\u0648\u0646 \u0627\u0644\u0645\u0633\u0627\u062D\u0629", "#ffffff")],
  imageTile: [number("columns", "Tiles across", "\u0639\u062F\u062F \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u0627\u062A \u0623\u0641\u0642\u064A\u064B\u0627", "4", 1, 20), number("rows", "Tiles down", "\u0639\u062F\u062F \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u064B\u0627", "4", 1, 20), color("background", "Background color", "\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#ffffff")],
  imageBatch: [select("format", "Output format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["jpg", "JPG (white background)", "JPG (\u062E\u0644\u0641\u064A\u0629 \u0628\u064A\u0636\u0627\u0621)"], ["png", "PNG (preserve transparency)", "PNG (\u064A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629)"], ["webp", "WebP (preserve transparency)", "WebP (\u064A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629)"]], "jpg"), number("quality", "Quality (%)", "\u0627\u0644\u062C\u0648\u062F\u0629 (%)", "90", 10, 100), number("maxWidth", "Maximum width (px)", "\u0623\u0642\u0635\u0649 \u0639\u0631\u0636 (\u0628\u0643\u0633\u0644)", "1600", 1, 1e4), number("maxHeight", "Maximum height (px)", "\u0623\u0642\u0635\u0649 \u0627\u0631\u062A\u0641\u0627\u0639 (\u0628\u0643\u0633\u0644)", "1600", 1, 1e4)],
  imageMeme: [text("top", "Top caption", "\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0644\u0648\u064A"), text("bottom", "Bottom caption", "\u0627\u0644\u0646\u0635 \u0627\u0644\u0633\u0641\u0644\u064A"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "48", 12, 160)],
  videoTime: [number("time", "Frame time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0625\u0637\u0627\u0631 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 86400, 0.1)],
  videoContact: [number("frames", "Number of preview frames", "\u0639\u062F\u062F \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629", "6", 2, 20)],
  videoTrim: [number("start", "Start time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 86400, 0.1), number("end", "End time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "5", 0.1, 86400, 0.1)],
  videoCrop: [number("x", "Left crop (%)", "\u0642\u0635 \u0645\u0646 \u0627\u0644\u064A\u0633\u0627\u0631 (%)", "10", 0, 90), number("y", "Top crop (%)", "\u0642\u0635 \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649 (%)", "10", 0, 90), number("width", "Crop width (%)", "\u0639\u0631\u0636 \u0627\u0644\u0642\u0635 (%)", "80", 10, 100), number("height", "Crop height (%)", "\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0642\u0635 (%)", "80", 10, 100)],
  videoEffect: [number("amount", "Effect amount", "\u0642\u0648\u0629 \u0627\u0644\u062A\u0623\u062B\u064A\u0631", "1.25", 0, 3, 0.1)],
  videoSpeed: [select("speed", "Playback speed", "\u0633\u0631\u0639\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644", [["0.5", "0.5\xD7 slower", "0.5\xD7 \u0623\u0628\u0637\u0623"], ["0.75", "0.75\xD7", "0.75\xD7"], ["1.25", "1.25\xD7", "1.25\xD7"], ["1.5", "1.5\xD7 faster", "1.5\xD7 \u0623\u0633\u0631\u0639"], ["2", "2\xD7 faster", "2\xD7 \u0623\u0633\u0631\u0639"]], "1.5")],
  videoConvert: [select("format", "Output format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["webm", "WebM", "WebM"], ["mp4", "MP4 (if supported)", "MP4 (\u0625\u0630\u0627 \u0643\u0627\u0646 \u0645\u062F\u0639\u0648\u0645\u064B\u0627)"]], "webm")],
  videoWatermark: [text("text", "Watermark text", "\u0646\u0635 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0627\u0626\u064A\u0629", "BMO Tools"), select("position", "Placement", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "28", 10, 120)],
  videoQuality: [select("quality", "Output quality", "\u062C\u0648\u062F\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["low", "Smaller file", "\u0645\u0644\u0641 \u0623\u0635\u063A\u0631"], ["medium", "Balanced", "\u0645\u062A\u0648\u0627\u0632\u0646\u0629"]], "low")],
  videoSplit: [number("splitAt", "Split time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u062A\u0642\u0633\u064A\u0645 (\u062B\u0648\u0627\u0646\u064D)", "5", 0.1, 86400, 0.1)],
  pdfMaxPages: [number("maxPages", "Maximum pages to scan", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0635\u0641\u062D\u0627\u062A", "50", 1, 100), number("rowTolerance", "Row grouping tolerance (PDF points)", "\u0647\u0627\u0645\u0634 \u062A\u062C\u0645\u064A\u0639 \u0627\u0644\u0635\u0641\u0648\u0641 (\u0646\u0642\u0627\u0637 PDF)", "3.5", 0.5, 20, 0.5), number("columnTolerance", "Column grouping tolerance (PDF points)", "\u0647\u0627\u0645\u0634 \u062A\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 (\u0646\u0642\u0627\u0637 PDF)", "14", 2, 50, 1), select("outputMode", "Output layout", "\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["single", "One table / \u062C\u062F\u0648\u0644 \u0648\u0627\u062D\u062F", "\u062C\u062F\u0648\u0644 \u0648\u0627\u062D\u062F"], ["per-page", "Separate page outputs / \u0645\u062E\u0631\u062C\u0627\u062A \u0644\u0643\u0644 \u0635\u0641\u062D\u0629", "\u0645\u062E\u0631\u062C\u0627\u062A \u0645\u0646\u0641\u0635\u0644\u0629 \u0644\u0643\u0644 \u0635\u0641\u062D\u0629"]], "single")],
  pdfPptx: [number("maxPages", "Maximum pages", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0635\u0641\u062D\u0627\u062A", "50", 1, 50), number("scale", "Render scale", "\u062F\u0642\u0629 \u0627\u0644\u0639\u0631\u0636", "1.5", 0.5, 2.5, 0.1)],
  jpegQuality: [number("quality", "JPEG quality (0.1\u20131)", "\u062C\u0648\u062F\u0629 JPEG (\u0645\u0646 0.1 \u0625\u0644\u0649 1)", "0.92", 0.1, 1, 0.01)],
  videoGif: [number("start", "Start time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 86400, 0.1), number("end", "End time (blank = clip end)", "\u0648\u0642\u062A \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0645\u0642\u0637\u0639)", "", 0, 86400, 0.1), number("fps", "Frames per second", "\u0625\u0637\u0627\u0631 \u0641\u064A \u0627\u0644\u062B\u0627\u0646\u064A\u0629", "10", 1, 15, 1), number("resolution", "Maximum width (px)", "\u0623\u0642\u0635\u0649 \u0639\u0631\u0636 (\u0628\u0643\u0633\u0644)", "480", 16, 640, 1)],
  audioTrim: [number("start", "Start time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 3600, 0.1), number("end", "End time (blank = audio end)", "\u0648\u0642\u062A \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0635\u0648\u062A)", "", 0, 3600, 0.1)],
  audioCompressor: [number("threshold", "Threshold (dB)", "\u0627\u0644\u0639\u062A\u0628\u0629 (\u062F\u064A\u0633\u064A\u0628\u0644)", "-24", -100, 0, 1), number("knee", "Knee (dB)", "\u0627\u0644\u0627\u0646\u062D\u0646\u0627\u0621 (\u062F\u064A\u0633\u064A\u0628\u0644)", "30", 0, 40, 1), number("ratio", "Compression ratio", "\u0646\u0633\u0628\u0629 \u0627\u0644\u0636\u063A\u0637", "12", 1, 20, 0.5), number("attack", "Attack (seconds)", "\u0632\u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0.003", 0, 1, 1e-3), number("release", "Release (seconds)", "\u0632\u0645\u0646 \u0627\u0644\u062A\u062D\u0631\u064A\u0631 (\u062B\u0648\u0627\u0646\u064D)", "0.25", 0, 1, 0.01)],
  audioFilter: [number("lowCut", "Low-cut frequency (Hz)", "\u062A\u0631\u062F\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0646\u062E\u0641\u0636 (\u0647\u0631\u062A\u0632)", "80", 0, 96e3, 1), number("highCut", "High-cut frequency (Hz; blank = automatic)", "\u062A\u0631\u062F\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0631\u062A\u0641\u0639 (\u0647\u0631\u062A\u0632\u061B \u0641\u0627\u0631\u063A = \u062A\u0644\u0642\u0627\u0626\u064A)", "", 0, 96e3, 1)],
  ocrLanguage: [select("language", "OCR languages", "\u0644\u063A\u0627\u062A OCR", [["ara+eng", "Arabic + English", "\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629"], ["ara", "Arabic", "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"], ["eng", "English", "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629"]], "ara+eng")],
  modelFormat: [select("format", "Output format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["glb", "GLB", "GLB"], ["obj", "OBJ", "OBJ"], ["stl", "STL", "STL"]], "glb")],
  currencyPair: [number("amount", "Amount", "\u0627\u0644\u0645\u0628\u0644\u063A", "100", 0, 1e15, 0.01), text("from", "From currency (ISO code)", "\u0627\u0644\u0639\u0645\u0644\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629 (\u0631\u0645\u0632 ISO)", "USD"), text("to", "To currency (ISO code)", "\u0627\u0644\u0639\u0645\u0644\u0629 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 (\u0631\u0645\u0632 ISO)", "EUR")],
  jsonXml: [area("text", "JSON input", "\u0646\u0635 JSON", '{\n  "message": "Hello"\n}'), text("root", "XML root element", "\u0639\u0646\u0635\u0631 \u062C\u0630\u0631 XML", "root")],
  qrGenerator: [area("text", "Text or URL for the QR code", "\u0627\u0644\u0646\u0635 \u0623\u0648 \u0627\u0644\u0631\u0627\u0628\u0637 \u062F\u0627\u062E\u0644 \u0631\u0645\u0632 QR", "", P("Paste text or a URL", "\u0627\u0644\u0635\u0642 \u0646\u0635\u064B\u0627 \u0623\u0648 \u0631\u0627\u0628\u0637\u064B\u0627"))],
  barcodeGenerator: [text("text", "Printable ASCII value", "\u0642\u064A\u0645\u0629 ASCII \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629", "ABC123")],
  invoiceGenerator: [text("from", "From / business name", "\u0645\u0646 / \u0627\u0633\u0645 \u0627\u0644\u0646\u0634\u0627\u0637"), text("to", "Bill to", "\u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 \u0625\u0644\u0649"), text("invoiceNumber", "Invoice number", "\u0631\u0642\u0645 \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629"), text("date", "Invoice date (YYYY-MM-DD)", "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 (YYYY-MM-DD)"), text("currency", "Currency symbol or code", "\u0631\u0645\u0632 \u0627\u0644\u0639\u0645\u0644\u0629 \u0623\u0648 \u0627\u0633\u0645\u0647\u0627", "$"), number("tax", "Tax rate (%)", "\u0646\u0633\u0628\u0629 \u0627\u0644\u0636\u0631\u064A\u0628\u0629 (%)", "0", 0, 100, 0.1), area("items", "Line items as JSON", "\u0628\u0646\u0648\u062F \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 \u0628\u0635\u064A\u063A\u0629 JSON", '[{"description":"Service","quantity":1,"price":100}]', P('[{"description":"Service","quantity":1,"price":100}]', '[{"description":"\u062E\u062F\u0645\u0629","quantity":1,"price":100}]')), area("notes", "Notes", "\u0645\u0644\u0627\u062D\u0638\u0627\u062A")],
  resumeGenerator: [text("name", "Full name", "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644"), text("title", "Professional title", "\u0627\u0644\u0645\u0633\u0645\u0649 \u0627\u0644\u0645\u0647\u0646\u064A"), text("email", "Email", "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A"), text("phone", "Phone", "\u0627\u0644\u0647\u0627\u062A\u0641"), text("location", "Location", "\u0627\u0644\u0645\u0648\u0642\u0639"), area("summary", "Summary", "\u0646\u0628\u0630\u0629 \u0645\u062E\u062A\u0635\u0631\u0629"), area("experience", "Experience (one item per line)", "\u0627\u0644\u062E\u0628\u0631\u0629 (\u0643\u0644 \u0639\u0646\u0635\u0631 \u0641\u064A \u0633\u0637\u0631)"), area("education", "Education (one item per line)", "\u0627\u0644\u062A\u0639\u0644\u064A\u0645 (\u0643\u0644 \u0639\u0646\u0635\u0631 \u0641\u064A \u0633\u0637\u0631)"), area("skills", "Skills (one item per line)", "\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A (\u0643\u0644 \u0639\u0646\u0635\u0631 \u0641\u064A \u0633\u0637\u0631)")]
};
var groupIcons = {
  documents: FileText,
  spreadsheets: Table2,
  "image-editing": Image,
  "video-editing": Video,
  "audio-editing": AudioLines,
  ocr: FileText,
  "cad-3d": Film,
  "currency-tools": SlidersHorizontal,
  "developer-tools": AlignLeft,
  generators: Sparkles
};
var toolIcons = {
  pdfToText: AlignLeft,
  pdfRenderPng: FileImage,
  pdfRenderJpg: FileImage,
  pdfSplit: Scissors,
  pdfExtract: Scissors,
  pdfDelete: Scissors,
  pdfReorder: ListOrdered,
  pdfDuplicate: Copy,
  pdfPageNumbers: TextCursorInput,
  pdfBates: ListOrdered,
  pdfWatermark: Stamp,
  pdfHeaderFooter: BookOpen,
  pdfBlankPages: FileText,
  pdfCrop: Crop,
  pdfEditMetadata: SlidersHorizontal,
  pdfCleanMetadata: ShieldCheck,
  pdfFillForm: CheckCircle2,
  pdfFlattenForm: CheckCircle2,
  pdfPageReport: Info,
  pdfCompare: AlignLeft,
  pdfResave: FileText,
  pdfRasterCompress: FileImage,
  pdfProtect: ShieldCheck,
  pdfUnlock: KeyRound,
  docxToText: AlignLeft,
  docxToHtml: FileText,
  docxToMarkdown: FileText,
  docxToPdf: FileText,
  pdfToDocx: FileText,
  textToDocx: FileText,
  markdownToDocx: FileText,
  htmlToDocx: FileText,
  textToPdf: FileText,
  csvToDocxTable: Table2,
  xlsxToCsv: Table2,
  xlsxToJson: Table2,
  xlsxToHtml: Table2,
  xlsxToMarkdown: Table2,
  xlsxToTsv: Table2,
  xlsxCleanRows: Scissors,
  xlsxMergeSheets: Columns2,
  xlsxSplitSheets: Scissors,
  xlsxToPdf: FileText,
  csvToXlsx: Table2,
  jsonToXlsx: Table2,
  tsvToXlsx: Table2,
  csvToJsonFile: Table2,
  csvMerge: Columns2,
  csvSplit: Scissors,
  csvToHtml: FileText,
  csvToXml: FileText,
  xmlToCsv: Table2,
  csvClean: WandSparkles,
  csvFilterSort: SlidersHorizontal,
  imageCrop: Crop,
  imageRotate: RotateCw,
  imageFlip: FlipHorizontal,
  imageWatermark: Stamp,
  imageText: TextCursorInput,
  imageGrayscale: Palette,
  imageSepia: Palette,
  imageInvert: Palette,
  imageBrightness: SlidersHorizontal,
  imageContrast: SlidersHorizontal,
  imageSaturation: Palette,
  imageBlur: Brush,
  imageSharpen: Brush,
  imagePixelate: Grid2X2,
  imageRounded: Crop,
  imageBorder: FileImage,
  imageBackground: Palette,
  imageChromaKey: WandSparkles,
  imageCollage: Columns2,
  imageContact: Grid2X2,
  imageGridSplit: Scissors,
  imagePadding: Maximize2,
  imageTile: Grid2X2,
  imageBatchResize: Maximize2,
  imageMeme: TextCursorInput,
  imageUpscale: WandSparkles,
  videoMetadata: Info,
  videoThumbnail: Play,
  videoContact: Film,
  videoTrim: Scissors,
  videoMute: VolumeX,
  videoAudio: AudioLines,
  videoCrop: Crop,
  video720: Maximize2,
  video480: Maximize2,
  videoRotate: RotateCw,
  videoFlip: FlipHorizontal,
  videoGrayscale: Palette,
  videoSepia: Palette,
  videoBlur: Brush,
  videoBrightness: SlidersHorizontal,
  videoContrast: SlidersHorizontal,
  videoSaturation: Palette,
  videoSpeed: Play,
  videoWatermark: Stamp,
  videoPortrait: Video,
  videoSquare: Video,
  videoConvert: Film,
  videoCompress: SlidersHorizontal,
  videoMerge: Columns2,
  videoSplit: Scissors,
  pdfToExcel: Table2,
  bankStatementToCsv: Table2,
  pdfToPptx: FileText,
  heicToJpg: FileImage,
  videoToGif: Film,
  mp3ToWav: AudioLines,
  m4aToMp3: AudioLines,
  videoToMp3: AudioLines,
  audioCutter: Scissors,
  audioCompressor: SlidersHorizontal,
  audioNoiseFilter: AudioLines,
  voiceRecorder: AudioLines,
  ocrLocal: TextCursorInput,
  dxfToSvg: Crop,
  modelConvert: Film,
  currencyConverter: SlidersHorizontal,
  jsonToXml: FileText,
  htmlFormatter: AlignLeft,
  cssMinifier: SlidersHorizontal,
  sqlFormatter: Table2,
  qrGenerator: Grid2X2,
  barcodeGenerator: Grid2X2,
  invoiceGenerator: FileText,
  resumeGenerator: FileText,
  speechToText: AudioLines
};
var raw = second_tool_manifest_default;
var secondToolGroups = raw.groups;
var secondTools = raw.tools.map((item) => ({
  ...item,
  fields: formProfiles[item.form] ?? [],
  icon: toolIcons[item.op] ?? groupIcons[item.group] ?? Sparkles,
  category: item.group,
  titleKey: `second.${item.id}.title`,
  descKey: `second.${item.id}.desc`,
  searchTerms: [item.title.en, item.title.ar, item.description.en, item.description.ar, item.group]
}));
var secondToolById = Object.fromEntries(secondTools.map((item) => [item.id, item]));
var secondToolGroupBySlug = Object.fromEntries(secondToolGroups.map((item) => [item.slug, item]));
var secondToolIds = new Set(secondTools.map((item) => item.id));
var secondToolItems = secondTools.map(({ id, titleKey, descKey, icon, category, searchTerms }) => ({ id, titleKey, descKey, icon, color: category === "documents" ? "rose" : category === "spreadsheets" ? "teal" : category === "image-editing" ? "pink" : "violet", category, searchTerms }));

// api/public-api.ts
import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";

// client/src/lib/prompt-token-estimator.ts
var MAX_PROMPT_CHARS = 25e4;
var SUPPORTED_ENCODINGS = /* @__PURE__ */ new Set(["cl100k_base", "o200k_base"]);
async function countPromptTokens(text3, encoding) {
  if (typeof text3 !== "string" || !text3.trim()) {
    throw new Error("text is required / \u062D\u0642\u0644 \u0627\u0644\u0646\u0635 \u0645\u0637\u0644\u0648\u0628");
  }
  if (text3.length > MAX_PROMPT_CHARS) {
    throw new Error("Text is too large (maximum 250,000 characters) / \u0627\u0644\u0646\u0635 \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627 (\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 250000 \u062D\u0631\u0641)");
  }
  if (!SUPPORTED_ENCODINGS.has(encoding)) {
    throw new Error("Choose cl100k_base or o200k_base / \u0627\u062E\u062A\u0631 cl100k_base \u0623\u0648 o200k_base");
  }
  const mod = await (encoding === "cl100k_base" ? import("gpt-tokenizer/encoding/cl100k_base") : import("gpt-tokenizer/encoding/o200k_base"));
  const encode = mod.encode ?? mod.default?.encode;
  return encode(text3, { allowedSpecial: "all" }).length;
}

// client/src/lib/additional-tool-specs.ts
var P2 = (en, ar) => ({ en, ar });
var L = (en, ar = en) => P2(en, ar);
var submit = P2("Run locally", "\u062A\u0634\u063A\u064A\u0644 \u0645\u062D\u0644\u064A\u064B\u0627");
var local = P2("Processed locally in the browser; no data is uploaded.", "\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0644\u0627 \u064A\u062A\u0645 \u0631\u0641\u0639 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A.");
var f = (key, en, ar, type = "textarea", extra = {}) => ({ key, label: P2(en, ar), type, rows: type === "textarea" ? 6 : void 0, ...extra });
var text2 = (key = "text", en = "Text", ar = "\u0627\u0644\u0646\u0635", type = "textarea", extra = {}) => f(key, en, ar, type, extra);
var num = (key, en, ar) => f(key, en, ar, "number", { step: "any" });
var R = (en, value, ar = en, block = false) => ({ label: P2(en, ar), value, block });
var out = (rows, note = local) => ({ rows, note });
var one = (key = "text", en = "Input", ar = "\u0627\u0644\u0625\u062F\u062E\u0627\u0644") => [text2(key, en, ar)];
var req = (v, k) => {
  if (v === void 0 || !v.trim()) throw new Error(`${k} is required / \u0627\u0644\u062D\u0642\u0644 ${k} \u0645\u0637\u0644\u0648\u0628`);
  return v;
};
var rawReq = (v, k) => {
  if (v === void 0 || v.length === 0) throw new Error(`${k} is required / \u0627\u0644\u062D\u0642\u0644 ${k} \u0645\u0637\u0644\u0648\u0628`);
  return v;
};
var present = (v, k) => {
  if (v === void 0) throw new Error(`${k} is required / \u0627\u0644\u062D\u0642\u0644 ${k} \u0645\u0637\u0644\u0648\u0628`);
  return v;
};
var safeJsonStringify = (x) => {
  const s = JSON.stringify(x);
  if (s === void 0) throw new Error("Unsupported JSON value / \u0642\u064A\u0645\u0629 JSON \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629");
  return s;
};
var hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var json = (v, k = "JSON") => {
  try {
    return JSON.parse(req(v, k));
  } catch (e) {
    throw new Error(`Invalid ${k}: provide valid JSON / ${k} \u063A\u064A\u0631 \u0635\u0627\u0644\u062D: \u0623\u062F\u062E\u0644 JSON \u0635\u062D\u064A\u062D\u064B\u0627`);
  }
};
var stableMean = (values) => {
  let scale = 0;
  for (const value of values) scale = Math.max(scale, Math.abs(value));
  return scale === 0 ? 0 : scale * (values.reduce((sum, value) => sum + value / scale, 0) / values.length);
};
var finite = (v, k) => {
  const n = Number(req(v, k));
  if (!Number.isFinite(n)) throw new Error(`${k} must be a finite number / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 ${k} \u0631\u0642\u0645\u064B\u0627 \u0645\u062D\u062F\u0648\u062F\u064B\u0627`);
  return n;
};
var list = (v, k) => {
  const raw2 = req(v, k).trim();
  if (raw2.split(",").some((part) => !part.trim())) throw new Error(`${k} contains an empty component / \u064A\u062D\u062A\u0648\u064A ${k} \u0639\u0644\u0649 \u0639\u0646\u0635\u0631 \u0641\u0627\u0631\u063A`);
  const parts = raw2.split(/[\s,]+/);
  if (parts.length > 1e4) throw new Error(`${k} may contain at most 10,000 values / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0647\u0648 10000 \u0642\u064A\u0645\u0629`);
  const a = parts.map(Number);
  if (a.some((x) => !Number.isFinite(x))) throw new Error(`${k} contains a non-number / \u064A\u062D\u062A\u0648\u064A ${k} \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0631\u0642\u0645\u064A\u0629`);
  return a;
};
var pretty = (x) => JSON.stringify(x, null, 2);
var csvQuote = (x) => {
  const s = x == null ? "" : String(x);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
function escapeMarkdownPipes(value) {
  let result = "";
  for (const character of value) {
    if (character === "|") {
      let slashes = 0;
      for (let i = result.length - 1; i >= 0 && result[i] === "\\"; i--) slashes++;
      if (slashes % 2 === 0) result += "\\";
    }
    result += character;
  }
  return result;
}
function parseCsv(s) {
  const rows = [];
  let row = [], cell = "", quoted = false, closed = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
        closed = true;
      } else cell += c;
    } else if (closed) {
      if (c === ",") {
        row.push(cell);
        cell = "";
        closed = false;
      } else if (c === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
        closed = false;
      } else if (c === "\r") {
      } else throw new Error("Invalid CSV characters after quoted field / \u0645\u062D\u0627\u0631\u0641 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0628\u0639\u062F \u062D\u0642\u0644 CSV \u0645\u0642\u062A\u0628\u0633");
    } else if (c === '"' && cell === "") quoted = true;
    else if (c === '"') throw new Error("Unexpected quote in CSV field / \u0627\u0642\u062A\u0628\u0627\u0633 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639 \u0641\u064A \u062D\u0642\u0644 CSV");
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c !== "\r") cell += c;
  }
  if (quoted) throw new Error("Unclosed CSV quote / \u0639\u0644\u0627\u0645\u0629 \u0627\u0642\u062A\u0628\u0627\u0633 CSV \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629");
  row.push(cell);
  if (row.length > 1 || row[0]) rows.push(row);
  return rows;
}
function placeholders(s) {
  return [...s.matchAll(/\{\{\s*([\w.-]+)\s*\}\}/g)].map((m) => m[1]);
}
function compareLines(a, b) {
  const x = a.split(/\r?\n/), y = b.split(/\r?\n/);
  if ((x.length + 1) * (y.length + 1) > 4e6) throw new Error("Text is too large for an in-browser line diff; compare smaller sections / \u0627\u0644\u0646\u0635 \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627 \u0644\u0641\u0631\u0642 \u0627\u0644\u0623\u0633\u0637\u0631 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0642\u0627\u0631\u0646 \u0623\u062C\u0632\u0627\u0621 \u0623\u0635\u063A\u0631");
  const dp = Array.from({ length: x.length + 1 }, () => new Uint32Array(y.length + 1));
  for (let i2 = x.length - 1; i2 >= 0; i2--) for (let j2 = y.length - 1; j2 >= 0; j2--) dp[i2][j2] = x[i2] === y[j2] ? dp[i2 + 1][j2 + 1] + 1 : Math.max(dp[i2 + 1][j2], dp[i2][j2 + 1]);
  const lines = [];
  let i = 0, j = 0;
  while (i < x.length && j < y.length) {
    if (x[i] === y[j]) {
      lines.push(`  ${x[i]}`);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) lines.push(`- ${x[i++]}`);
    else lines.push(`+ ${y[j++]}`);
  }
  while (i < x.length) lines.push(`- ${x[i++]}`);
  while (j < y.length) lines.push(`+ ${y[j++]}`);
  return { text: lines.join("\n") || "No changes / \u0644\u0627 \u062A\u063A\u064A\u064A\u0631\u0627\u062A", similarity: 2 * dp[0][0] / Math.max(x.length + y.length, 1) };
}
function diff(a, b) {
  return compareLines(a, b).text;
}
function canonical(x) {
  if (Array.isArray(x)) return x.map(canonical);
  if (x && typeof x === "object") {
    const out2 = /* @__PURE__ */ Object.create(null);
    for (const k of Object.keys(x).sort()) out2[k] = canonical(x[k]);
    return out2;
  }
  return x;
}
function decodeBase64Utf8(value) {
  const binary = atob(value);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
function infer(x) {
  if (x === null) return { type: "null" };
  if (Array.isArray(x)) {
    const items = x.map(infer);
    const unique = [...new Map(items.map((item) => [JSON.stringify(item), item])).values()];
    return { type: "array", items: unique.length === 1 ? unique[0] : unique.length ? { anyOf: unique } : {} };
  }
  if (typeof x === "object") {
    const properties = /* @__PURE__ */ Object.create(null);
    for (const [k, v] of Object.entries(x)) properties[k] = infer(v);
    return { type: "object", properties, required: Object.keys(x), additionalProperties: false };
  }
  return { type: typeof x === "number" ? Number.isInteger(x) ? "integer" : "number" : typeof x };
}
async function tokenizer(name, s) {
  const mod = await (name === "cl100k_base" ? import("gpt-tokenizer/encoding/cl100k_base") : import("gpt-tokenizer/encoding/o200k_base"));
  const encode = mod.encode ?? mod.default?.encode;
  return encode(s, { allowedSpecial: "all" }).length;
}
async function tokenChunks(name, s, size, overlap) {
  const mod = await (name === "cl100k_base" ? import("gpt-tokenizer/encoding/cl100k_base") : import("gpt-tokenizer/encoding/o200k_base"));
  const encode = mod.encode ?? mod.default?.encode, decode = mod.decode ?? mod.default?.decode, tokens = encode(s, { allowedSpecial: "all" }), chunks = [];
  let start = 0;
  while (start < tokens.length) {
    const end = Math.min(tokens.length, start + size);
    chunks.push(`[${chunks.length + 1}] ${end - start} tokens
${decode(tokens.slice(start, end))}`);
    if (end === tokens.length) break;
    start = end - overlap;
  }
  return chunks;
}
function rejectRemoteRef(x) {
  if (JSON.stringify(x).match(/\$ref\s*["']?\s*:\s*["']?https?:\/\//i)) throw new Error("Remote $ref URLs are unsupported; use local schemas only / \u0645\u0631\u0627\u062C\u0639 $ref \u0627\u0644\u0628\u0639\u064A\u062F\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629");
}
async function validateSchema(schema, instance, language) {
  rejectRemoteRef(schema);
  if (schema && typeof schema === "object" && typeof schema.$schema === "string" && /draft-0?7|draft-06|draft-04/i.test(schema.$schema)) throw new Error("JSON Schema draft-04/06/07 is not supported; use draft 2020-12 or omit $schema / \u0645\u062E\u0637\u0637\u0627\u062A JSON \u0627\u0644\u0642\u062F\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629\u061B \u0627\u0633\u062A\u062E\u062F\u0645 2020-12 \u0623\u0648 \u0627\u062D\u0630\u0641 $schema");
  const mod = await import("ajv/dist/2020.js");
  const Ajv = mod.default ?? mod;
  const ajv = new Ajv({ strict: false, allErrors: true });
  const fn = ajv.compile(schema);
  if (instance !== void 0 && !fn(instance)) return (fn.errors || []).map((error) => ajvErrorMessage(error, language)).join("\n");
  return "";
}
function validateSchemaShape(schema, path = "schema") {
  const errors = [];
  if (typeof schema === "boolean") return errors;
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
    return [`${path} must be a schema object or boolean`];
  }
  if (schema.type !== void 0 && !(typeof schema.type === "string" || Array.isArray(schema.type) && schema.type.every((x) => typeof x === "string"))) {
    errors.push(`${path}.type must be a string or string array`);
  }
  if (schema.required !== void 0 && (!Array.isArray(schema.required) || schema.required.some((x) => typeof x !== "string"))) {
    errors.push(`${path}.required must be an array of strings`);
  }
  if (schema.properties !== void 0 && (!schema.properties || typeof schema.properties !== "object" || Array.isArray(schema.properties))) {
    errors.push(`${path}.properties must be an object`);
  }
  if (schema.properties && typeof schema.properties === "object" && !Array.isArray(schema.properties)) {
    for (const [k, v] of Object.entries(schema.properties)) errors.push(...validateSchemaShape(v, `${path}.properties.${k}`));
  }
  if (schema.items !== void 0) errors.push(...validateSchemaShape(schema.items, `${path}.items`));
  for (const key of ["anyOf", "oneOf", "allOf"]) if (schema[key] !== void 0) {
    if (!Array.isArray(schema[key])) errors.push(`${path}.${key} must be an array`);
    else schema[key].forEach((x, i) => errors.push(...validateSchemaShape(x, `${path}.${key}[${i}]`)));
  }
  return errors;
}
function ajvErrorMessage(error, language) {
  const path = error.instancePath || "(root)", params = error.params || {};
  if (language !== "ar") return `${path} ${error.message}`;
  const typeNames = { string: "\u0646\u0635\u064B\u0627", number: "\u0631\u0642\u0645\u064B\u0627", integer: "\u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627", boolean: "\u0642\u064A\u0645\u0629 \u0645\u0646\u0637\u0642\u064A\u0629", object: "\u0643\u0627\u0626\u0646\u064B\u0627", array: "\u0645\u0635\u0641\u0648\u0641\u0629", null: "\u0642\u064A\u0645\u0629 null" };
  let message = "\u0644\u0627 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0642\u064A\u0645\u0629 \u0645\u062E\u0637\u0637 JSON";
  switch (error.keyword) {
    case "required":
      message = `\u062A\u0641\u062A\u0642\u062F \u0627\u0644\u062E\u0627\u0635\u064A\u0629 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \xAB${params.missingProperty}\xBB`;
      break;
    case "type":
      message = `\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645\u0629 ${typeNames[params.type] || "\u0645\u0646 \u0627\u0644\u0646\u0648\u0639 \u0627\u0644\u0645\u0637\u0644\u0648\u0628"}`;
      break;
    case "additionalProperties":
      message = `\u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0627\u0644\u062E\u0627\u0635\u064A\u0629 \u0627\u0644\u0625\u0636\u0627\u0641\u064A\u0629 \xAB${params.additionalProperty}\xBB`;
      break;
    case "minimum":
      message = `\u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0642\u0644 \u0627\u0644\u0642\u064A\u0645\u0629 \u0639\u0646 ${params.limit}`;
      break;
    case "maximum":
      message = `\u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0632\u064A\u062F \u0627\u0644\u0642\u064A\u0645\u0629 \u0639\u0644\u0649 ${params.limit}`;
      break;
    case "exclusiveMinimum":
      message = `\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 ${params.limit}`;
      break;
    case "exclusiveMaximum":
      message = `\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645\u0629 \u0623\u0635\u063A\u0631 \u0645\u0646 ${params.limit}`;
      break;
    case "minLength":
      message = `\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0642\u0644 \u0637\u0648\u0644 \u0627\u0644\u0646\u0635 \u0639\u0646 ${params.limit} \u0645\u062D\u0627\u0631\u0641`;
      break;
    case "maxLength":
      message = `\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0632\u064A\u062F \u0637\u0648\u0644 \u0627\u0644\u0646\u0635 \u0639\u0644\u0649 ${params.limit} \u0645\u062D\u0631\u0641\u064B\u0627`;
      break;
    case "minItems":
      message = `\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0642\u0644 \u0639\u062F\u062F \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0629 \u0639\u0646 ${params.limit}`;
      break;
    case "maxItems":
      message = `\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0632\u064A\u062F \u0639\u062F\u062F \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0629 \u0639\u0644\u0649 ${params.limit}`;
      break;
    case "pattern":
      message = "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0635 \u0627\u0644\u0646\u0645\u0637 \u0627\u0644\u0645\u062D\u062F\u062F";
      break;
    case "format":
      message = `\u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0635 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 ${params.format}`;
      break;
    case "enum":
      message = "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0642\u064A\u0645\u0629 \u0625\u062D\u062F\u0649 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627";
      break;
    case "const":
      message = "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u062D\u062F\u062F\u0629";
      break;
    case "anyOf":
      message = "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0623\u062D\u062F \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0627\u0644\u0628\u062F\u064A\u0644\u0629";
      break;
    case "oneOf":
      message = "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062E\u0637\u0637\u064B\u0627 \u0628\u062F\u064A\u0644\u064B\u0627 \u0648\u0627\u062D\u062F\u064B\u0627 \u0641\u0642\u0637";
      break;
    case "allOf":
      message = "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629";
      break;
    case "not":
      message = "\u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062E\u0637\u0637\u064B\u0627 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647";
      break;
    case "uniqueItems":
      message = "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0629 \u0641\u0631\u064A\u062F\u0629";
      break;
  }
  return `${path === "(root)" ? "\u0627\u0644\u062C\u0630\u0631" : `\u0627\u0644\u0645\u0633\u0627\u0631 ${path}`}: ${message}`;
}
var validFunctionName = (value) => typeof value === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(value);
var isSchema = (value) => typeof value === "boolean" || !!value && typeof value === "object" && !Array.isArray(value);
var validContentBlocks = (value) => Array.isArray(value) && value.every((block) => block && typeof block === "object" && (block.type === "text" && typeof block.text === "string" || block.type === "image_url" && block.image_url && typeof block.image_url.url === "string"));
var validFunctionTool = (tool) => !!tool && typeof tool === "object" && tool.type === "function" && !!tool.function && typeof tool.function === "object" && validFunctionName(tool.function.name) && (tool.function.description === void 0 || typeof tool.function.description === "string") && (tool.function.parameters === void 0 || isSchema(tool.function.parameters) && validateSchemaShape(tool.function.parameters).length === 0);
function schemaToTypeScript(root) {
  const literal = (value) => value === null ? "null" : typeof value === "string" ? JSON.stringify(value) : typeof value === "number" || typeof value === "boolean" ? String(value) : Array.isArray(value) ? `readonly [${value.map(literal).join(", ")}]` : value && typeof value === "object" ? `Readonly<{ ${Object.entries(value).map(([key, item]) => `${JSON.stringify(key)}: ${literal(item)};`).join(" ")} }>` : "unknown";
  const activeRefs = /* @__PURE__ */ new Set();
  const typeOf = (schema) => {
    if (typeof schema === "boolean") return schema ? "unknown" : "never";
    if (!schema || typeof schema !== "object" || Array.isArray(schema)) return "unknown";
    if (typeof schema.$ref === "string") {
      const ref = schema.$ref;
      if (!ref.startsWith("#/")) throw new Error("Only local JSON Schema references are supported / \u0627\u0644\u0645\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0641\u0642\u0637 \u0645\u062F\u0639\u0648\u0645\u0629");
      if (activeRefs.has(ref)) return "unknown";
      let target = root;
      for (const segment of ref.slice(2).split("/").map((part) => part.replace(/~1/g, "/").replace(/~0/g, "~"))) {
        if (!target || typeof target !== "object" || !hasOwn(target, segment)) throw new Error(`Unresolved JSON Schema reference: ${ref} / \u0645\u0631\u062C\u0639 JSON Schema \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F`);
        target = target[segment];
      }
      activeRefs.add(ref);
      const resolved = typeOf(target);
      activeRefs.delete(ref);
      return resolved;
    }
    if (hasOwn(schema, "const")) return literal(schema.const);
    if (Array.isArray(schema.enum)) return schema.enum.map(literal).join(" | ") || "never";
    if (Array.isArray(schema.anyOf) || Array.isArray(schema.oneOf)) return (schema.anyOf || schema.oneOf).map(typeOf).join(" | ") || "never";
    if (Array.isArray(schema.allOf)) return schema.allOf.map((item) => `(${typeOf(item)})`).join(" & ") || "unknown";
    const names = { string: "string", number: "number", integer: "number", boolean: "boolean", null: "null", array: "Array<unknown>", object: "Record<string, unknown>" };
    if (Array.isArray(schema.type)) return [...new Set(schema.type.map((name) => name === "array" ? Array.isArray(schema.items) ? `readonly [${schema.items.map(typeOf).join(", ")}]` : `Array<${typeOf(schema.items ?? {})}>` : names[name] || "unknown"))].join(" | ") || "unknown";
    if (schema.type === "array" || schema.items !== void 0) {
      if (Array.isArray(schema.items)) return `readonly [${schema.items.map(typeOf).join(", ")}]`;
      return `Array<${typeOf(schema.items ?? {})}>`;
    }
    if (schema.type === "object" || schema.properties || schema.additionalProperties !== void 0) {
      if (schema.properties && typeof schema.properties === "object" && !Array.isArray(schema.properties)) {
        const required = new Set(Array.isArray(schema.required) ? schema.required : []);
        return `{ ${Object.entries(schema.properties).map(([key, value]) => `${JSON.stringify(key)}${required.has(key) ? "" : "?"}: ${typeOf(value)};`).join(" ")} }`;
      }
      return `{ [key: string]: ${schema.additionalProperties === true || schema.additionalProperties === void 0 ? "unknown" : typeOf(schema.additionalProperties)} }`;
    }
    return names[schema.type] || "unknown";
  };
  return typeOf(root);
}
var commonTimeZones = [["UTC", "UTC", "UTC"], ["Africa/Cairo", "Cairo", "\u0627\u0644\u0642\u0627\u0647\u0631\u0629"], ["Europe/London", "London", "\u0644\u0646\u062F\u0646"], ["Europe/Paris", "Paris", "\u0628\u0627\u0631\u064A\u0633"], ["America/New_York", "New York", "\u0646\u064A\u0648\u064A\u0648\u0631\u0643"], ["America/Los_Angeles", "Los Angeles", "\u0644\u0648\u0633 \u0623\u0646\u062C\u0644\u0648\u0633"], ["Asia/Dubai", "Dubai", "\u062F\u0628\u064A"], ["Asia/Riyadh", "Riyadh", "\u0627\u0644\u0631\u064A\u0627\u0636"], ["Asia/Tokyo", "Tokyo", "\u0637\u0648\u0643\u064A\u0648"], ["Asia/Kolkata", "Kolkata", "\u0643\u0648\u0644\u0643\u0627\u062A\u0627"], ["Australia/Sydney", "Sydney", "\u0633\u064A\u062F\u0646\u064A"]];
var timeZoneOptions = commonTimeZones.map(([value, en, ar]) => ({ value, label: L(en, ar) }));
function zonedParts(ms, zone) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ms));
  return Object.fromEntries(parts.filter((p) => p.type !== "literal").map((p) => [p.type, Number(p.value)]));
}
function localDateTimeToUtc(value, zone) {
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (!m) throw new Error("Enter a valid local date and time / \u0623\u062F\u062E\u0644 \u062A\u0627\u0631\u064A\u062E\u064B\u0627 \u0648\u0648\u0642\u062A\u064B\u0627 \u0645\u062D\u0644\u064A\u064A\u0646 \u0635\u0627\u0644\u062D\u064A\u0646");
  const [year, month, day, hour, minute, second] = m.slice(1).map((x) => Number(x || 0));
  const naiveDate = /* @__PURE__ */ new Date(0);
  naiveDate.setUTCFullYear(year, month - 1, day);
  naiveDate.setUTCHours(hour, minute, second, 0);
  if (naiveDate.getUTCFullYear() !== year || naiveDate.getUTCMonth() !== month - 1 || naiveDate.getUTCDate() !== day || hour > 23 || minute > 59 || second > 59) throw new Error("Invalid local calendar date or time / \u062A\u0627\u0631\u064A\u062E \u0623\u0648 \u0648\u0642\u062A \u0645\u062D\u0644\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  const naive = naiveDate.getTime();
  const offsetAt = (instant) => {
    const p = zonedParts(instant, zone), asUtc = /* @__PURE__ */ new Date(0);
    asUtc.setUTCFullYear(p.year, p.month - 1, p.day);
    asUtc.setUTCHours(p.hour, p.minute, p.second, 0);
    return asUtc.getTime() - instant;
  };
  const offsets = new Set([-36, -24, -12, 0, 12, 24, 36].map((hours) => offsetAt(naive + hours * 36e5)));
  const matches = [...offsets].map((offset) => naive - offset).filter((ms) => {
    const p = zonedParts(ms, zone);
    return p.year === year && p.month === month && p.day === day && p.hour === hour && p.minute === minute && p.second === second;
  }).sort((a, b) => a - b);
  if (!matches.length) throw new Error("This local time does not exist in that zone (daylight-saving change) / \u0647\u0630\u0627 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062D\u0644\u064A \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u0628\u0633\u0628\u0628 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0635\u064A\u0641\u064A");
  return new Date(matches[0]);
}
function formatXml(s) {
  const raw2 = req(s, "XML").replace(/^\uFEFF/, "");
  if (/^\s+<\?xml(?:\s|\?>)/.test(raw2)) throw new Error("XML declaration must be valid and appear first / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u0639\u0644\u0627\u0646 XML \u0635\u0627\u0644\u062D\u064B\u0627 \u0648\u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F");
  const x = raw2.trim(), tokens = [], stack = [];
  const namePattern = /^[A-Za-z_:][A-Za-z0-9_.:-]*$/;
  const validChar = (cp) => cp === 9 || cp === 10 || cp === 13 || cp >= 32 && cp <= 55295 || cp >= 57344 && cp <= 65533 || cp >= 65536 && cp <= 1114111;
  const checkChars = (value) => {
    if ([...value].some((c) => !validChar(c.codePointAt(0)))) throw new Error("Invalid XML character / \u0645\u062D\u0631\u0641 XML \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  };
  const checkRefs = (value, attribute = false) => {
    checkChars(value);
    if (attribute && value.includes("<")) throw new Error("An XML attribute cannot contain a raw < character / \u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0633\u0645\u0629 XML \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0632 < \u0645\u0628\u0627\u0634\u0631\u0629");
    const pattern = /&(#x[0-9a-f]+|#\d+|[A-Za-z_:][A-Za-z0-9_.:-]*);/gi;
    let match;
    while (match = pattern.exec(value)) {
      const ref = match[1];
      if (ref[0] === "#") {
        const cp = ref[1].toLowerCase() === "x" ? Number.parseInt(ref.slice(2), 16) : Number.parseInt(ref.slice(1), 10);
        if (!Number.isInteger(cp) || !validChar(cp)) throw new Error("Invalid XML character reference / \u0645\u0631\u062C\u0639 \u0645\u062D\u0631\u0641 XML \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
      } else if (!["amp", "lt", "gt", "quot", "apos"].includes(ref)) throw new Error(`Unknown XML entity &${ref}; / \u0643\u064A\u0627\u0646 XML \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641`);
    }
    if (value.replace(pattern, "").includes("&")) throw new Error("Malformed XML entity reference / \u0645\u0631\u062C\u0639 \u0643\u064A\u0627\u0646 XML \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644");
  };
  let i = 0, roots = 0, doctypeSeen = false, xmlDeclarationSeen = false;
  while (i < x.length) {
    if (x[i] !== "<") {
      const end2 = x.indexOf("<", i), next = end2 < 0 ? x.length : end2, text3 = x.slice(i, next);
      checkRefs(text3);
      if (!stack.length && text3.trim()) throw new Error("Text outside XML root / \u0646\u0635 \u062E\u0627\u0631\u062C \u062C\u0630\u0631 XML");
      tokens.push({ value: text3, kind: "text" });
      i = next;
      continue;
    }
    if (x.startsWith("<!--", i)) {
      const end2 = x.indexOf("-->", i + 4), comment = end2 < 0 ? "" : x.slice(i + 4, end2);
      if (end2 < 0 || comment.includes("--") || comment.endsWith("-")) throw new Error("Invalid or unclosed XML comment / \u062A\u0639\u0644\u064A\u0642 XML \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0623\u0648 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642");
      checkChars(comment);
      tokens.push({ value: x.slice(i, end2 + 3), kind: "markup" });
      i = end2 + 3;
      continue;
    }
    if (x.startsWith("<![CDATA[", i)) {
      const end2 = x.indexOf("]]>", i + 9), content = end2 < 0 ? "" : x.slice(i + 9, end2);
      if (end2 < 0 || !stack.length) throw new Error("Invalid or unclosed CDATA section / \u0642\u0633\u0645 CDATA \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0623\u0648 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642");
      checkChars(content);
      tokens.push({ value: x.slice(i, end2 + 3), kind: "text" });
      i = end2 + 3;
      continue;
    }
    if (x.startsWith("<?", i)) {
      const end2 = x.indexOf("?>", i + 2);
      if (end2 < 0) throw new Error("Unclosed XML processing instruction / \u062A\u0639\u0644\u064A\u0645\u0629 XML \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629");
      const body = x.slice(i + 2, end2), target = body.match(/^([A-Za-z_:][A-Za-z0-9_.:-]*)([\s\S]*)$/);
      if (!target) throw new Error("Invalid XML processing-instruction target / \u0647\u062F\u0641 \u062A\u0639\u0644\u064A\u0645\u0629 XML \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
      if (target[1].toLowerCase() === "xml") {
        const declaration = /^xml\s+version\s*=\s*(['"])1\.[01]\1(?:\s+encoding\s*=\s*(['"])[A-Za-z][A-Za-z0-9._-]*\2)?(?:\s+standalone\s*=\s*(['"])(?:yes|no)\3)?\s*$/;
        if (target[1] !== "xml" || i !== 0 || xmlDeclarationSeen || doctypeSeen || roots || tokens.length || !declaration.test(body)) throw new Error("XML declaration must be valid and appear first / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u0639\u0644\u0627\u0646 XML \u0635\u0627\u0644\u062D\u064B\u0627 \u0648\u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F");
        xmlDeclarationSeen = true;
      }
      checkChars(body);
      tokens.push({ value: x.slice(i, end2 + 2), kind: "markup" });
      i = end2 + 2;
      continue;
    }
    if (x.startsWith("<!DOCTYPE", i)) {
      if (doctypeSeen || roots) throw new Error("DOCTYPE must appear once before the XML root / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0638\u0647\u0631 DOCTYPE \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0642\u0628\u0644 \u062C\u0630\u0631 XML");
      let quote2 = "", brackets = 0, end2 = -1;
      for (let j = i + 9; j < x.length; j++) {
        const c = x[j];
        if (quote2) {
          if (c === quote2) quote2 = "";
          continue;
        }
        if (c === '"' || c === "'") {
          quote2 = c;
          continue;
        }
        if (c === "[") brackets++;
        else if (c === "]") {
          if (--brackets < 0) throw new Error("Malformed XML DOCTYPE subset / \u062C\u0632\u0621 DOCTYPE \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
        } else if (c === ">" && brackets === 0) {
          end2 = j;
          break;
        }
      }
      if (end2 < 0 || quote2 || brackets !== 0) throw new Error("Unclosed XML DOCTYPE / DOCTYPE XML \u063A\u064A\u0631 \u0645\u063A\u0644\u0642");
      tokens.push({ value: x.slice(i, end2 + 1), kind: "markup" });
      i = end2 + 1;
      doctypeSeen = true;
      continue;
    }
    if (x.startsWith("<!", i)) throw new Error("Unsupported or malformed XML declaration / \u0625\u0639\u0644\u0627\u0646 XML \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645 \u0623\u0648 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
    let quote = "", end = -1;
    for (let j = i + 1; j < x.length; j++) {
      const c = x[j];
      if (quote) {
        if (c === quote) quote = "";
        continue;
      }
      if (c === '"' || c === "'") {
        quote = c;
        continue;
      }
      if (c === ">") {
        end = j;
        break;
      }
    }
    if (end < 0 || quote) throw new Error("Unclosed XML tag or attribute / \u0648\u0633\u0645 XML \u0623\u0648 \u0633\u0645\u0629 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629");
    const token = x.slice(i, end + 1);
    if (token.startsWith("</")) {
      const name = token.match(/^<\/([^\s/>]+)\s*>$/)?.[1];
      if (!name || !namePattern.test(name) || stack.pop() !== name) throw new Error("Mismatched XML tags / \u0639\u0644\u0627\u0645\u0627\u062A XML \u063A\u064A\u0631 \u0645\u062A\u0637\u0627\u0628\u0642\u0629");
    } else {
      const inner = token.slice(1, -1), selfClosing = /\/\s*$/.test(inner), body = selfClosing ? inner.replace(/\/\s*$/, "") : inner, nameMatch = body.match(/^([^\s/>]+)([\s\S]*)$/), name = nameMatch?.[1], attrs = nameMatch?.[2] ?? "";
      if (!name || !namePattern.test(name)) throw new Error("Invalid XML name / \u0627\u0633\u0645 XML \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
      const seen = /* @__PURE__ */ new Set();
      let rest = attrs;
      while (rest.length) {
        const leading = rest.match(/^\s+/)?.[0].length ?? 0;
        rest = rest.slice(leading);
        if (!rest) break;
        const attrMatch = rest.match(/^([^\s=/>]+)\s*=/);
        if (!attrMatch || !namePattern.test(attrMatch[1])) throw new Error("XML attributes must use unique names and quoted values / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0633\u062A\u062E\u062F\u0645 \u0633\u0645\u0627\u062A XML \u0623\u0633\u0645\u0627\u0621 \u0641\u0631\u064A\u062F\u0629 \u0648\u0642\u064A\u0645\u064B\u0627 \u0645\u0642\u062A\u0628\u0633\u0629");
        const attrName = attrMatch[1];
        if (seen.has(attrName)) throw new Error(`Duplicate XML attribute ${attrName} / \u0633\u0645\u0629 XML \u0645\u0643\u0631\u0631\u0629`);
        seen.add(attrName);
        rest = rest.slice(attrMatch[0].length).replace(/^\s+/, "");
        const delimiter = rest[0];
        if (delimiter !== '"' && delimiter !== "'") throw new Error("XML attributes must use quoted values / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0633\u062A\u062E\u062F\u0645 \u0633\u0645\u0627\u062A XML \u0642\u064A\u0645\u064B\u0627 \u0645\u0642\u062A\u0628\u0633\u0629");
        const close = rest.indexOf(delimiter, 1);
        if (close < 0) throw new Error("Unclosed XML attribute / \u0633\u0645\u0629 XML \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629");
        checkRefs(rest.slice(1, close), true);
        rest = rest.slice(close + 1);
        if (rest && !/^\s/.test(rest)) throw new Error("XML attributes must be separated by whitespace / \u064A\u062C\u0628 \u0641\u0635\u0644 \u0633\u0645\u0627\u062A XML \u0628\u0645\u0633\u0627\u0641\u0629");
      }
      if (!stack.length && ++roots > 1) throw new Error("XML must have exactly one root element / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A XML \u0639\u0644\u0649 \u0639\u0646\u0635\u0631 \u062C\u0630\u0631 \u0648\u0627\u062D\u062F \u0641\u0642\u0637");
      if (!selfClosing) stack.push(name);
    }
    tokens.push({ value: token, kind: "markup" });
    i = end + 1;
  }
  if (stack.length || roots !== 1) throw new Error("Invalid XML document: unclosed tags or missing root / \u0645\u0633\u062A\u0646\u062F XML \u063A\u064A\u0631 \u0635\u0627\u0644\u062D: \u0648\u0633\u0648\u0645 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629 \u0623\u0648 \u062C\u0630\u0631 \u0645\u0641\u0642\u0648\u062F");
  let depth = 0, previous = null, result = "";
  for (const token of tokens) {
    const closing = token.kind === "markup" && token.value.startsWith("</"), opening = token.kind === "markup" && !closing && !token.value.startsWith("<!") && !token.value.startsWith("<?") && !/\/\s*>$/.test(token.value);
    if (closing) depth = Math.max(0, depth - 1);
    if (result && previous === "markup" && token.kind === "markup") result += `
${"  ".repeat(depth)}`;
    result += token.value;
    if (opening) depth++;
    previous = token.kind;
  }
  return result;
}
function firstEmbeddedJson(input) {
  if (input.length > 1e6) throw new Error("Response is too large to scan for embedded JSON (maximum 1,000,000 characters) / \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0643\u0628\u064A\u0631\u0629 \u062C\u062F\u064B\u0627 \u0644\u0644\u0628\u062D\u062B \u0639\u0646 JSON \u0645\u0636\u0645\u0646");
  const stack = [];
  let quoted = false, escaped = false;
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === '"') quoted = false;
      continue;
    }
    if (c === '"') {
      quoted = true;
      continue;
    }
    if (c === "{" || c === "[") {
      stack.push({ open: c, start: i });
      continue;
    }
    if (c === "}" || c === "]") {
      const expected = c === "}" ? "{" : "[";
      if (!stack.length || stack[stack.length - 1].open !== expected) {
        stack.length = 0;
        continue;
      }
      const candidate = stack.pop();
      if (!stack.length) {
        try {
          return JSON.parse(input.slice(candidate.start, i + 1));
        } catch {
        }
      }
    }
  }
  throw new Error("No valid JSON object or array found / \u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0643\u0627\u0626\u0646 \u0623\u0648 \u0645\u0635\u0641\u0648\u0641\u0629 JSON \u0635\u0627\u0644\u062D\u0629");
}
function validateCronField(field, min, max) {
  if (!field || !field.split(",").every((part) => {
    const [base, stepText] = part.split("/");
    if (part.split("/").length > 2 || stepText !== void 0 && (!/^\d+$/.test(stepText) || Number(stepText) < 1)) return false;
    const value = base === "*" ? null : base.match(/^(\d+)(?:-(\d+))?$/);
    if (base !== "*" && !value) return false;
    const a = value ? Number(value[1]) : min, b = value?.[2] === void 0 ? a : Number(value[2]);
    return a >= min && b <= max && a <= b;
  })) throw new Error(`Invalid cron field ${field} (${min}-${max}) / \u062D\u0642\u0644 cron \u063A\u064A\u0631 \u0635\u0627\u0644\u062D`);
}
var specs = {};
var add = (id, fields, smoke, run) => {
  specs[id] = { fields, submit, smokeValues: smoke, run };
};
var aiIds = ["prompt-template-builder", "system-prompt-builder", "prompt-variable-checker", "prompt-diff", "prompt-linter", "prompt-token-estimator", "context-window-planner", "llm-cost-estimator", "chat-payload-builder", "tool-schema-builder", "tool-call-payload-builder", "json-schema-validator", "json-schema-generator", "jsonl-dataset-validator", "fine-tune-jsonl-builder", "rag-chunking-tool", "embedding-similarity", "transcript-to-chat-json", "batch-prompt-splitter", "retrieval-context-builder", "eval-dataset-builder", "eval-rubric-builder", "agent-workflow-builder", "mcp-config-builder", "openapi-endpoint-explorer", "api-request-builder", "response-json-extractor", "secret-redactor", "model-output-comparator", "tool-schema-validator", "prompt-dataset-cleaner", "agent-task-decomposer", "json-schema-to-typescript"];
var select2 = (key, en, ar, options) => f(key, en, ar, "select", { options });
var encOpts = [{ value: "o200k_base", label: L("o200k_base", "o200k_base") }, { value: "cl100k_base", label: L("cl100k_base", "cl100k_base") }];
for (const id of aiIds) {
  let fields = one(), smoke = { text: "Create a concise JSON response." };
  if (id === "prompt-template-builder") {
    fields = [text2("template", "Template", "\u0627\u0644\u0642\u0627\u0644\u0628"), f("variables", "Variables JSON", "JSON \u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0627\u062A", "textarea")];
    smoke = { template: "Hello {{name}}!", variables: '{"name":"Ada"}' };
  } else if (id === "system-prompt-builder") {
    fields = [f("role", "Role", "\u0627\u0644\u062F\u0648\u0631"), f("goal", "Goal", "\u0627\u0644\u0647\u062F\u0641"), f("constraints", "Constraints", "\u0627\u0644\u0642\u064A\u0648\u062F"), f("outputFormat", "Output format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C")];
    smoke = { role: "Assistant", goal: "Answer clearly", constraints: "Be concise", outputFormat: "JSON" };
  } else if (id === "prompt-variable-checker") {
    fields = [text2("template", "Template", "\u0627\u0644\u0642\u0627\u0644\u0628"), f("variables", "Supplied variables JSON", "JSON \u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0627\u062A", "textarea")];
    smoke = { template: "Hi {{name}} {{missing}}", variables: '{"name":"A"}' };
  } else if (id === "prompt-diff") {
    fields = [text2("baseline", "Baseline", "\u0627\u0644\u0623\u0633\u0627\u0633\u064A"), text2("revised", "Revised", "\u0627\u0644\u0645\u0639\u062F\u0651\u0644")];
    smoke = { baseline: "one\ntwo", revised: "one\nthree" };
  } else if (id === "prompt-token-estimator") {
    fields = [text2("text", "Text (max 250,000 characters)", "\u0627\u0644\u0646\u0635 (\u0628\u062D\u062F \u0623\u0642\u0635\u0649 250000 \u062D\u0631\u0641)", "textarea", { max: 25e4 }), select2("encoding", "Encoding", "\u0627\u0644\u062A\u0631\u0645\u064A\u0632", encOpts)];
    smoke = { text: "Count these tokens", encoding: "o200k_base" };
  } else if (id === "context-window-planner") {
    fields = [text2("system", "System text", "\u0646\u0635 \u0627\u0644\u0646\u0638\u0627\u0645"), text2("user", "User text", "\u0646\u0635 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645"), text2("retrieval", "Retrieval text", "\u0646\u0635 \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639"), f("outputReserve", "Output reserve tokens", "\u0627\u062D\u062A\u064A\u0627\u0637\u064A \u0631\u0645\u0648\u0632 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", "number", { step: 1, min: 0 }), f("contextLimit", "Context limit", "\u062D\u062F \u0627\u0644\u0633\u064A\u0627\u0642", "number", { step: 1, min: 1 }), select2("encoding", "Encoding", "\u0627\u0644\u062A\u0631\u0645\u064A\u0632", encOpts)];
    smoke = { system: "You are helpful", user: "Hello", retrieval: "Fact", outputReserve: "100", contextLimit: "4096", encoding: "o200k_base" };
  } else if (id === "llm-cost-estimator") {
    fields = [f("inputTokens", "Input tokens", "\u0631\u0645\u0648\u0632 \u0627\u0644\u0625\u062F\u062E\u0627\u0644", "number", { step: 1, min: 0 }), f("outputTokens", "Output tokens", "\u0631\u0645\u0648\u0632 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", "number", { step: 1, min: 0 }), num("inputRate", "Input USD per million", "\u0633\u0639\u0631 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0628\u0627\u0644\u062F\u0648\u0644\u0627\u0631 \u0644\u0643\u0644 \u0645\u0644\u064A\u0648\u0646"), num("outputRate", "Output USD per million", "\u0633\u0639\u0631 \u0627\u0644\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u062F\u0648\u0644\u0627\u0631 \u0644\u0643\u0644 \u0645\u0644\u064A\u0648\u0646")];
    smoke = { inputTokens: "1000", outputTokens: "500", inputRate: "2", outputRate: "4" };
  } else if (id === "chat-payload-builder") {
    fields = [text2("model", "Model", "\u0627\u0644\u0646\u0645\u0648\u0630\u062C", "text", { defaultValue: "gpt-4o-mini" }), text2("system", "System message", "\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0646\u0638\u0627\u0645"), text2("user", "User message", "\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645"), num("temperature", "Temperature", "\u0627\u0644\u062D\u0631\u0627\u0631\u0629"), num("maxTokens", "Max tokens", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0631\u0645\u0648\u0632")];
    smoke = { model: "gpt-4o-mini", system: "Be helpful", user: "Hello", temperature: "0.2", maxTokens: "100" };
  } else if (id === "tool-schema-builder") {
    fields = [text2("name", "Function name", "\u0627\u0633\u0645 \u0627\u0644\u062F\u0627\u0644\u0629", "text"), text2("description", "Description", "\u0627\u0644\u0648\u0635\u0641"), f("properties", "Properties JSON", "JSON \u0627\u0644\u062E\u0635\u0627\u0626\u0635"), f("required", "Required names JSON array", "\u0645\u0635\u0641\u0648\u0641\u0629 \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629")];
    smoke = { name: "lookup", description: "Look up a value", properties: '{"query":{"type":"string"}}', required: '["query"]' };
  } else if (id === "tool-call-payload-builder") {
    fields = [f("messages", "Messages JSON", "JSON \u0627\u0644\u0631\u0633\u0627\u0626\u0644"), f("tools", "Tools JSON", "JSON \u0627\u0644\u0623\u062F\u0648\u0627\u062A"), text2("model", "Model", "\u0627\u0644\u0646\u0645\u0648\u0630\u062C")];
    smoke = { messages: '[{"role":"user","content":"Hi"}]', tools: "[]", model: "gpt-4o-mini" };
  } else if (id === "json-schema-validator") {
    fields = [f("schema", "Schema JSON", "JSON \u0627\u0644\u0645\u062E\u0637\u0637"), f("instance", "Instance JSON", "JSON \u0627\u0644\u0645\u062B\u0627\u0644")];
    smoke = { schema: '{"type":"object","properties":{"x":{"type":"number"}},"required":["x"]}', instance: '{"x":1}' };
  } else if (id === "tool-schema-validator") {
    fields = [f("schema", "Tool schema JSON", "JSON \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u062F\u0627\u0629")];
    smoke = { schema: '{"type":"function","function":{"name":"lookup","description":"Find","parameters":{"type":"object","properties":{"q":{"type":"string"}},"required":["q"]}}}' };
  } else if (id === "json-schema-generator") {
    smoke = { text: '{"name":"Ada","age":30,"tags":["a"]}' };
  } else if (id === "jsonl-dataset-validator") {
    smoke = { text: '{"a":1}\n{"a":2}' };
  } else if (id === "fine-tune-jsonl-builder") {
    fields = [f("messages", "Messages JSON array", "\u0645\u0635\u0641\u0648\u0641\u0629 \u0627\u0644\u0631\u0633\u0627\u0626\u0644 JSON")];
    smoke = { messages: '[{"role":"user","content":"Hi"},{"role":"assistant","content":"Hello"}]' };
  } else if (id === "rag-chunking-tool") {
    fields = [text2("text", "Text", "\u0627\u0644\u0646\u0635"), num("chunkSize", "Chunk size tokens", "\u062D\u062C\u0645 \u0627\u0644\u0645\u0642\u0637\u0639 \u0628\u0627\u0644\u0631\u0645\u0648\u0632"), num("overlap", "Overlap tokens", "\u0627\u0644\u062A\u062F\u0627\u062E\u0644 \u0628\u0627\u0644\u0631\u0645\u0648\u0632"), select2("encoding", "Encoding", "\u0627\u0644\u062A\u0631\u0645\u064A\u0632", encOpts)];
    smoke = { text: "one two three four five", chunkSize: "3", overlap: "1", encoding: "o200k_base" };
  } else if (id === "embedding-similarity") {
    fields = [text2("vectorA", "Vector A", "\u0627\u0644\u0645\u062A\u062C\u0647 \u0623"), text2("vectorB", "Vector B", "\u0627\u0644\u0645\u062A\u062C\u0647 \u0628")];
    smoke = { vectorA: "1,0,2", vectorB: "2,1,0" };
  } else if (id === "transcript-to-chat-json") {
    smoke = { text: "System: Be concise\nUser: Hi\nAssistant: Hello" };
  } else if (id === "batch-prompt-splitter") {
    fields = [text2("records", "Records (one per line)", "\u0627\u0644\u0633\u062C\u0644\u0627\u062A (\u0633\u062C\u0644 \u0644\u0643\u0644 \u0633\u0637\u0631)"), num("batchSize", "Batch size", "\u062D\u062C\u0645 \u0627\u0644\u062F\u0641\u0639\u0629")];
    smoke = { records: "a\nb\nc", batchSize: "2" };
  } else if (id === "retrieval-context-builder") {
    fields = [f("snippets", "Labeled snippets JSON array", "\u0645\u0635\u0641\u0648\u0641\u0629 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0645\u0635\u0646\u0641\u0629"), num("maxChars", "Maximum characters", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0623\u062D\u0631\u0641")];
    smoke = { snippets: '[{"label":"Doc 1","text":"A fact"}]', maxChars: "1000" };
  } else if (id === "eval-dataset-builder") {
    fields = [f("cases", "Test cases JSON array", "\u0645\u0635\u0641\u0648\u0641\u0629 \u062D\u0627\u0644\u0627\u062A \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631")];
    smoke = { cases: '[{"input":"2+2","expected":"4"}]' };
  } else if (id === "eval-rubric-builder") {
    fields = [f("criteria", "Criteria (one per line)", "\u0627\u0644\u0645\u0639\u0627\u064A\u064A\u0631 (\u0645\u0639\u064A\u0627\u0631 \u0644\u0643\u0644 \u0633\u0637\u0631)"), num("scale", "Scale maximum", "\u0623\u0642\u0635\u0649 \u0645\u0642\u064A\u0627\u0633")];
    smoke = { criteria: "Correctness\nClarity", scale: "5" };
  } else if (id === "agent-workflow-builder") {
    fields = [f("steps", "Steps (one per line)", "\u0627\u0644\u062E\u0637\u0648\u0627\u062A (\u062E\u0637\u0648\u0629 \u0644\u0643\u0644 \u0633\u0637\u0631)")];
    smoke = { steps: "Collect input\nValidate input\nReturn result" };
  } else if (id === "agent-task-decomposer") {
    fields = [text2("goal", "Goal", "\u0627\u0644\u0647\u062F\u0641"), f("steps", "Steps (one per line)", "\u0627\u0644\u062E\u0637\u0648\u0627\u062A (\u062E\u0637\u0648\u0629 \u0644\u0643\u0644 \u0633\u0637\u0631)")];
    smoke = { goal: "Prepare report", steps: "Gather data\nAnalyze data\nWrite report" };
  } else if (id === "mcp-config-builder") {
    fields = [text2("serverName", "Server name", "\u0627\u0633\u0645 \u0627\u0644\u062E\u0627\u062F\u0645"), text2("command", "Command", "\u0627\u0644\u0623\u0645\u0631"), f("args", "Arguments JSON array", "\u0645\u0635\u0641\u0648\u0641\u0629 \u0627\u0644\u0648\u0633\u0627\u0626\u0637 JSON"), f("env", "Environment JSON object", "\u0643\u0627\u0626\u0646 \u0627\u0644\u0628\u064A\u0626\u0629 JSON")];
    smoke = { serverName: "local", command: "node", args: '["server.js"]', env: '{"MODE":"local"}' };
  } else if (id === "openapi-endpoint-explorer") {
    fields = [f("spec", "OpenAPI JSON", "JSON OpenAPI")];
    smoke = { spec: '{"openapi":"3.0.0","paths":{"/pets":{"get":{"operationId":"listPets","summary":"List pets"}}}}' };
  } else if (id === "api-request-builder") {
    fields = [text2("method", "HTTP method", "\u0637\u0631\u064A\u0642\u0629 HTTP"), text2("url", "URL", "\u0627\u0644\u0631\u0627\u0628\u0637"), f("headers", "Headers JSON", "JSON \u0627\u0644\u062A\u0631\u0648\u064A\u0633\u0627\u062A"), f("body", "Body JSON (optional)", "JSON \u0627\u0644\u062C\u0633\u0645 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)")];
    smoke = { method: "POST", url: "https://example.test/items", headers: '{"Content-Type":"application/json"}', body: '{"x":1}' };
  } else if (id === "response-json-extractor") {
    smoke = { text: 'Result: ```json\n{"ok":true}\n```' };
  } else if (id === "secret-redactor") {
    smoke = { text: "Authorization: Bearer abc123 and api_key=secret" };
  } else if (id === "model-output-comparator") {
    fields = [text2("actual", "Actual output", "\u0627\u0644\u0646\u0627\u062A\u062C \u0627\u0644\u0641\u0639\u0644\u064A"), text2("expected", "Expected output", "\u0627\u0644\u0646\u0627\u062A\u062C \u0627\u0644\u0645\u062A\u0648\u0642\u0639")];
    smoke = { actual: "hello\nworld", expected: "hello\nearth" };
  } else if (id === "prompt-dataset-cleaner") {
    fields = [text2("jsonl", "JSONL data", "\u0628\u064A\u0627\u0646\u0627\u062A JSONL"), f("deduplicate", "Deduplicate (true/false)", "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u062A\u0643\u0631\u0627\u0631 (true/false)", "text")];
    smoke = { jsonl: ' {"x":1} \n\n{"x":1}\n{"x":2}', deduplicate: "true" };
  } else if (id === "json-schema-to-typescript") {
    smoke = { text: '{"type":"object","properties":{"name":{"type":"string"},"age":{"type":"integer"}},"required":["name"]}' };
  }
  add(id, fields, smoke, async (v, language) => {
    if (id === "prompt-template-builder") {
      const t = req(v.template, "template"), vars = json(v.variables, "variables");
      if (!vars || typeof vars !== "object" || Array.isArray(vars)) throw new Error("variables must be a JSON object / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0627\u062A \u0643\u0627\u0626\u0646 JSON");
      const names = placeholders(t), missing = [...new Set(names.filter((n) => !hasOwn(vars, n)))], rendered = t.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_, name) => !hasOwn(vars, name) ? `{{${name}}}` : typeof vars[name] === "object" ? safeJsonStringify(vars[name]) : String(vars[name]));
      return out([R("Rendered template", rendered, "\u0627\u0644\u0642\u0627\u0644\u0628 \u0627\u0644\u0645\u0633\u062A\u0628\u062F\u0644", true), R("Missing placeholders", missing.length ? missing.join(", ") : "None / \u0644\u0627 \u064A\u0648\u062C\u062F", "\u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0627\u062A \u0627\u0644\u0645\u0641\u0642\u0648\u062F\u0629")]);
    }
    if (id === "system-prompt-builder") {
      return out([R("System prompt", `[ROLE]
${req(v.role, "role")}

[GOAL]
${req(v.goal, "goal")}

[CONSTRAINTS]
${req(v.constraints, "constraints")}

[OUTPUT FORMAT]
${req(v.outputFormat, "outputFormat")}`, "\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0646\u0638\u0627\u0645", true)]);
    }
    if (id === "prompt-variable-checker") {
      const n = [...new Set(placeholders(req(v.template, "template")))], o = json(v.variables, "variables"), keys = Object.keys(o), missing = n.filter((x) => !keys.includes(x)), unused = keys.filter((x) => !n.includes(x));
      return out([R("Placeholders", n.join(", ") || "None", "\u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0627\u062A"), R("Missing", missing.join(", ") || "None", "\u0627\u0644\u0645\u0641\u0642\u0648\u062F\u0629"), R("Unused supplied", unused.join(", ") || "None", "\u0627\u0644\u0645\u0642\u062F\u0645\u0629 \u0648\u063A\u064A\u0631 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0629")]);
    }
    if (id === "prompt-diff") return out([R("Line diff", diff(req(v.baseline, "baseline"), req(v.revised, "revised")), "\u0641\u0631\u0642 \u0627\u0644\u0623\u0633\u0637\u0631", true)]);
    if (id === "prompt-linter") {
      const t = req(v.text, "prompt"), checks = [["Task", /\b(task|goal|do|create|build|write|answer)\b/i, "\u0627\u0644\u0645\u0647\u0645\u0629"], ["Context", /\b(context|background|given|based on)\b/i, "\u0627\u0644\u0633\u064A\u0627\u0642"], ["Constraints", /\b(must|should|constraint|limit|avoid)\b/i, "\u0627\u0644\u0642\u064A\u0648\u062F"], ["Output format", /\b(output|format|json|table|return)\b/i, "\u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C"], ["Examples", /\b(example|sample|few-shot)\b/i, "\u0627\u0644\u0623\u0645\u062B\u0644\u0629"]];
      return out(checks.map(([name, re, ar]) => R(name, re.test(t) ? "Found / \u0645\u0648\u062C\u0648\u062F" : "Missing: add a specific section or instruction / \u0645\u0641\u0642\u0648\u062F: \u0623\u0636\u0641 \u0642\u0633\u0645\u064B\u0627 \u0623\u0648 \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0645\u062D\u062F\u062F\u0629", ar)));
    }
    if (id === "prompt-token-estimator") {
      const encoding = v.encoding, count = await countPromptTokens(v.text ?? "", encoding);
      return out([R("Exact token count", String(count), "\u0639\u062F\u062F \u0627\u0644\u0631\u0645\u0648\u0632 \u0627\u0644\u062F\u0642\u064A\u0642"), R("Encoding", encoding, "\u0627\u0644\u062A\u0631\u0645\u064A\u0632")]);
    }
    if (id === "context-window-planner") {
      if (!["cl100k_base", "o200k_base"].includes(v.encoding)) throw new Error("Choose cl100k_base or o200k_base / \u0627\u062E\u062A\u0631 cl100k_base \u0623\u0648 o200k_base");
      const enc = v.encoding, parts = await Promise.all([v.system || "", v.user || "", v.retrieval || ""].map((x) => tokenizer(enc, x))), reserve = finite(v.outputReserve, "outputReserve"), limit = finite(v.contextLimit, "contextLimit");
      if (!Number.isSafeInteger(reserve) || !Number.isSafeInteger(limit) || reserve < 0 || limit < 1) throw new Error("Token budgets must be whole safe integers / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0645\u064A\u0632\u0627\u0646\u064A\u0627\u062A \u0627\u0644\u0631\u0645\u0648\u0632 \u0623\u0639\u062F\u0627\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u0629 \u0622\u0645\u0646\u0629");
      const used = parts.reduce((a, b) => a + b, 0) + reserve;
      return out([R("Prompt tokens", String(parts.reduce((a, b) => a + b, 0)), "\u0631\u0645\u0648\u0632 \u0627\u0644\u0645\u0637\u0627\u0644\u0628\u0629"), R("Total reserved", String(used), "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u062D\u062C\u0648\u0632"), R("Remaining", String(limit - used), "\u0627\u0644\u0645\u062A\u0628\u0642\u064A"), R("Usage", `${(used / limit * 100).toFixed(2)}%`, "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645")]);
    }
    if (id === "llm-cost-estimator") {
      const it = finite(v.inputTokens, "inputTokens"), ot = finite(v.outputTokens, "outputTokens"), ir = finite(v.inputRate, "inputRate"), or = finite(v.outputRate, "outputRate");
      if (!Number.isSafeInteger(it) || !Number.isSafeInteger(ot) || [it, ot, ir, or].some((x) => x < 0)) throw new Error("Token counts and rates cannot be negative / \u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0631\u0645\u0648\u0632 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0633\u0627\u0644\u0628\u0629");
      const a = it * ir / 1e6, b = ot * or / 1e6;
      return out([R("Input cost (USD)", a.toFixed(8), "\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0625\u062F\u062E\u0627\u0644"), R("Output cost (USD)", b.toFixed(8), "\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C"), R("Total cost (USD)", (a + b).toFixed(8), "\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A\u0629")]);
    }
    if (id === "chat-payload-builder") {
      const p = { model: req(v.model, "model"), messages: [{ role: "system", content: req(v.system, "system") }, { role: "user", content: req(v.user, "user") }] };
      if (v.temperature !== void 0 && v.temperature.trim() !== "") {
        p.temperature = finite(v.temperature, "temperature");
        if (p.temperature < 0 || p.temperature > 2) throw new Error("temperature must be between 0 and 2 / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u062D\u0631\u0627\u0631\u0629 \u0628\u064A\u0646 0 \u06482");
      }
      if (v.maxTokens !== void 0 && v.maxTokens.trim() !== "") {
        p.max_tokens = finite(v.maxTokens, "maxTokens");
        if (!Number.isSafeInteger(p.max_tokens) || p.max_tokens < 1) throw new Error("maxTokens must be positive / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0648\u062C\u0628\u064B\u0627");
      }
      return out([R("Chat Completions JSON", pretty(p), "JSON \u0645\u062D\u0627\u062F\u062B\u0629 Completions", true)]);
    }
    if (id === "tool-schema-builder") {
      const name = req(v.name, "name");
      if (!validFunctionName(name)) throw new Error("Function names must use 1\u201364 letters, digits, underscores, or hyphens / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0643\u0648\u0646 \u0627\u0644\u0627\u0633\u0645 \u0645\u0646 1 \u0625\u0644\u0649 64 \u062D\u0631\u0641\u064B\u0627 \u0623\u0648 \u0631\u0642\u0645\u064B\u0627 \u0623\u0648 _ \u0623\u0648 -");
      const properties = json(v.properties, "properties"), required = json(v.required || "[]", "required");
      if (!properties || typeof properties !== "object" || Array.isArray(properties) || Object.values(properties).some((x) => !isSchema(x))) throw new Error("properties must be an object whose values are JSON Schema objects or booleans / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 properties \u0643\u0627\u0626\u0646\u064B\u0627 \u0628\u0642\u064A\u0645 \u0645\u062E\u0637\u0637\u0627\u062A JSON \u0623\u0648 \u0642\u064A\u0645 \u0645\u0646\u0637\u0642\u064A\u0629");
      if (!Array.isArray(required) || required.some((x) => typeof x !== "string") || required.some((x) => !hasOwn(properties, x))) throw new Error("required must contain existing property names / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A required \u0623\u0633\u0645\u0627\u0621 \u062E\u0635\u0627\u0626\u0635 \u0645\u0648\u062C\u0648\u062F\u0629");
      const parameters = { type: "object", properties, required, additionalProperties: false };
      const shapeErrors = validateSchemaShape(parameters);
      if (shapeErrors.length) throw new Error(shapeErrors.join("\n"));
      await validateSchema(parameters);
      const description = v.description?.trim();
      return out([R("Function tool schema", pretty({ type: "function", function: { name, ...description ? { description } : {}, parameters } }), "\u0645\u062E\u0637\u0637 \u0623\u062F\u0627\u0629 \u0627\u0644\u062F\u0627\u0644\u0629", true)]);
    }
    if (id === "tool-call-payload-builder") {
      const messages = json(v.messages, "messages"), tools = json(v.tools || "[]", "tools"), validCall = (call) => !!call && typeof call === "object" && call.type === "function" && typeof call.id === "string" && call.function && validFunctionName(call.function.name) && typeof call.function.arguments === "string", validMessage = (m) => {
        if (!m || typeof m !== "object" || Array.isArray(m) || !["system", "developer", "user", "assistant", "tool"].includes(m.role)) return false;
        const blocks = typeof m.content === "string" || validContentBlocks(m.content), assistantToolOnly = m.role === "assistant" && m.content == null && Array.isArray(m.tool_calls) && m.tool_calls.length > 0;
        if (!blocks && !assistantToolOnly) return false;
        if (m.role === "tool" && typeof m.tool_call_id !== "string") return false;
        if (m.tool_calls !== void 0 && (!Array.isArray(m.tool_calls) || m.tool_calls.some((call) => !validCall(call)))) return false;
        return true;
      };
      if (!Array.isArray(messages) || !Array.isArray(tools) || messages.some((m) => !validMessage(m)) || tools.some((tool) => !validFunctionTool(tool))) throw new Error("messages and tools must contain valid OpenAI roles, content blocks, function names and parameter schemas / \u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0623\u062F\u0648\u0627\u0631\u064B\u0627 \u0648\u0643\u062A\u0644 \u0645\u062D\u062A\u0648\u0649 \u0648\u0623\u0633\u0645\u0627\u0621 \u062F\u0648\u0627\u0644 \u0648\u0645\u062E\u0637\u0637\u0627\u062A \u0635\u0627\u0644\u062D\u0629");
      for (const tool of tools) if (tool.function.parameters !== void 0) await validateSchema(tool.function.parameters);
      return out([R("Local request body", pretty({ model: req(v.model, "model"), messages, tools }), "\u062C\u0633\u0645 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0645\u062D\u0644\u064A", true)]);
    }
    if (id === "json-schema-validator") {
      const s = json(v.schema, "schema"), i = json(v.instance, "instance"), e = await validateSchema(s, i, language);
      return out([R(e ? "Validation errors" : "Valid instance", e || "Instance matches schema / \u0627\u0644\u0645\u062B\u0627\u0644 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0645\u062E\u0637\u0637", e ? "\u0623\u062E\u0637\u0627\u0621 \u0627\u0644\u062A\u062D\u0642\u0642" : "\u0627\u0644\u0645\u062B\u0627\u0644 \u0635\u0627\u0644\u062D")]);
    }
    if (id === "tool-schema-validator") {
      const s = json(v.schema, "schema"), isOpenAi = !!s && s.type === "function" && !!s.function && typeof s.function === "object", isMcp = !!s && typeof s.name === "string" && hasOwn(s, "inputSchema"), target = isOpenAi ? s.function?.parameters : isMcp ? s.inputSchema : void 0, name = isOpenAi ? s.function?.name : s?.name, description = isOpenAi ? s.function?.description : isMcp ? s.description : void 0;
      if (isOpenAi && (!validFunctionName(name) || description !== void 0 && typeof description !== "string" || !isSchema(target))) throw new Error("Malformed OpenAI function tool: use a valid name, optional string description, and JSON Schema parameters / \u0628\u0646\u064A\u0629 \u0623\u062F\u0627\u0629 OpenAI \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629: \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0633\u0645\u064B\u0627 \u0635\u0627\u0644\u062D\u064B\u0627 \u0648\u0648\u0635\u0641\u064B\u0627 \u0646\u0635\u064A\u064B\u0627 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u064B\u0627 \u0648\u0645\u0639\u0644\u0645\u0627\u062A JSON Schema");
      if (isMcp && (!validFunctionName(name) || description !== void 0 && typeof description !== "string" || !isSchema(target))) throw new Error("Malformed MCP tool: use a valid name, optional string description, and JSON Schema inputSchema / \u0628\u0646\u064A\u0629 \u0623\u062F\u0627\u0629 MCP \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629: \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0633\u0645\u064B\u0627 \u0635\u0627\u0644\u062D\u064B\u0627 \u0648\u0648\u0635\u0641\u064B\u0627 \u0646\u0635\u064A\u064B\u0627 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u064B\u0627 \u0648\u0645\u062E\u0637\u0637 inputSchema");
      if (!isOpenAi && !isMcp) throw new Error("Expected an OpenAI function tool or MCP tool with name and inputSchema / \u062A\u0648\u0642\u0651\u0639 \u0623\u062F\u0627\u0629 OpenAI \u0623\u0648 MCP \u062A\u062D\u062A\u0648\u064A name \u0648inputSchema");
      const shapeErrors = validateSchemaShape(target), required = target?.required, properties = target?.properties;
      if (required !== void 0 && (!Array.isArray(required) || required.some((x) => typeof x !== "string" || !properties || !hasOwn(properties, x)))) throw new Error("Tool schema required names must exist in properties / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0623\u0633\u0645\u0627\u0621 required \u0645\u0648\u062C\u0648\u062F\u0629 \u0641\u064A properties");
      const inner = shapeErrors.length ? shapeErrors.join("\n") : await validateSchema(target);
      return out([R("Tool structure", inner ? "Invalid parameters schema: " + inner : "Valid OpenAI-function/MCP structure / \u0628\u0646\u064A\u0629 \u0623\u062F\u0627\u0629 \u0635\u0627\u0644\u062D\u0629", inner ? "\u0645\u062E\u0637\u0637 \u0645\u0639\u0644\u0645\u0627\u062A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" : "\u0628\u0646\u064A\u0629 OpenAI/MCP \u0635\u0627\u0644\u062D\u0629")]);
    }
    if (id === "json-schema-to-typescript") {
      const s = json(v.text, "schema");
      return out([R("TypeScript type", `type Root = ${schemaToTypeScript(s)};`, "\u0646\u0648\u0639 TypeScript", true)], P2("Converts local references, const values, type unions, enums, objects, and arrays. Recursive references are shown as unknown; unsupported keywords are not fully modeled.", "\u064A\u062D\u0648\u0651\u0644 \u0627\u0644\u0645\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0648\u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u062B\u0627\u0628\u062A\u0629 \u0648\u0627\u062A\u062D\u0627\u062F\u0627\u062A \u0627\u0644\u0623\u0646\u0648\u0627\u0639 \u0648\u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u0648\u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0627\u062A. \u062A\u0638\u0647\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A\u0629 \u0643\u0640 unknown\u061B \u0648\u0644\u0627 \u062A\u064F\u0646\u0645\u0630\u062C \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644."));
    }
    if (id === "json-schema-generator") {
      return out([R("Generated JSON Schema", pretty(infer(json(v.text, "sample"))), "\u0645\u062E\u0637\u0637 JSON \u0627\u0644\u0645\u0646\u0634\u0623", true)]);
    }
    if (id === "jsonl-dataset-validator") {
      const lines = req(v.text, "JSONL").split(/\r?\n/), bad = [];
      let good = 0;
      lines.forEach((line, i) => {
        if (line === "" && i === lines.length - 1) return;
        if (!line.trim()) {
          bad.push(`${i + 1}: empty JSONL line / \u0633\u0637\u0631 JSONL \u0641\u0627\u0631\u063A`);
          return;
        }
        try {
          const value = JSON.parse(line);
          if (!value || typeof value !== "object" || Array.isArray(value)) bad.push(`${i + 1}: expected a JSON object / \u0645\u062A\u0648\u0642\u0639 \u0643\u0627\u0626\u0646 JSON`);
          else good++;
        } catch (e) {
          bad.push(`${i + 1}: invalid JSON / JSON \u063A\u064A\u0631 \u0635\u0627\u0644\u062D`);
        }
      });
      return out([R("Valid lines", String(good), "\u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u0635\u0627\u0644\u062D\u0629"), R("Invalid line numbers", bad.join("\n") || "None / \u0644\u0627 \u064A\u0648\u062C\u062F", "\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0623\u0633\u0637\u0631 \u063A\u064A\u0631 \u0627\u0644\u0635\u0627\u0644\u062D\u0629", true)]);
    }
    if (id === "fine-tune-jsonl-builder") {
      const m = json(v.messages, "messages");
      if (!Array.isArray(m) || !m.length || m.some((x) => !x.role || typeof x.content !== "string")) throw new Error("Messages must be an array of {role,content} / \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0645\u0635\u0641\u0648\u0641\u0629 \u0645\u0646 {role,content}");
      return out([R("Fine-tuning JSONL", JSON.stringify({ messages: m }), "JSONL \u0627\u0644\u0636\u0628\u0637 \u0627\u0644\u062F\u0642\u064A\u0642", true)]);
    }
    if (id === "rag-chunking-tool") {
      const s = req(v.text, "text"), size = Math.floor(finite(v.chunkSize, "chunkSize")), over = Math.floor(finite(v.overlap || "0", "overlap"));
      if (size < 1 || over < 0 || over >= size) throw new Error("Use chunkSize > 0 and 0 \u2264 overlap < chunkSize / \u0627\u0633\u062A\u062E\u062F\u0645 \u062D\u062C\u0645\u064B\u0627 \u0645\u0648\u062C\u0628\u064B\u0627 \u0648\u062A\u062F\u0627\u062E\u0644\u064B\u0627 \u0623\u0635\u063A\u0631 \u0645\u0646\u0647");
      if (!["cl100k_base", "o200k_base"].includes(v.encoding)) throw new Error("Choose cl100k_base or o200k_base / \u0627\u062E\u062A\u0631 cl100k_base \u0623\u0648 o200k_base");
      const enc = v.encoding;
      return out([R("Token chunks", (await tokenChunks(enc, s, size, over)).join("\n\n"), "\u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0628\u0627\u0644\u0631\u0645\u0648\u0632", true)]);
    }
    if (id === "embedding-similarity") {
      const a = list(v.vectorA, "vectorA"), b = list(v.vectorB, "vectorB");
      if (!a.length || a.length !== b.length) throw new Error("Vectors must have equal nonzero length / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0645\u062A\u062C\u0647\u0627\u062A \u0645\u062A\u0633\u0627\u0648\u064A\u0629 \u0648\u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629");
      const dot = a.reduce((s, x, i) => s + x * b[i], 0), na = Math.hypot(...a), nb = Math.hypot(...b);
      if (!na || !nb || ![dot, na, nb].every(Number.isFinite)) throw new Error("Vector values are too large or zero / \u0642\u064A\u0645 \u0627\u0644\u0645\u062A\u062C\u0647\u0627\u062A \u0643\u0628\u064A\u0631\u0629 \u062C\u062F\u064B\u0627 \u0623\u0648 \u0635\u0641\u0631\u064A\u0629");
      const cosine = dot / (na * nb), distance = Math.hypot(...a.map((x, i) => x - b[i]));
      if (!Number.isFinite(cosine) || !Number.isFinite(distance)) throw new Error("Vector calculation is outside the safe numeric range / \u0627\u0644\u062D\u0633\u0627\u0628 \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0622\u0645\u0646");
      return out([R("Cosine similarity", String(na && nb ? dot / (na * nb) : 0), "\u0627\u0644\u062A\u0634\u0627\u0628\u0647 \u0627\u0644\u062C\u064A\u0628\u064A"), R("Dot product", String(dot), "\u0627\u0644\u0636\u0631\u0628 \u0627\u0644\u0646\u0642\u0637\u064A"), R("Euclidean distance", String(Math.hypot(...a.map((x, i) => x - b[i]))), "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u0625\u0642\u0644\u064A\u062F\u064A\u0629")]);
    }
    if (id === "transcript-to-chat-json") {
      const lines = req(v.text, "transcript").split(/\r?\n/), msgs = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line.trim()) continue;
        const m = line.match(/^\s*(user|assistant|system)\s*:\s*(.*)$/i);
        if (m) {
          if (!m[2].trim()) throw new Error(`Line ${i + 1} has an empty speaker message / \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u062B \u0641\u064A \u0627\u0644\u0633\u0637\u0631 ${i + 1} \u0641\u0627\u0631\u063A\u0629`);
          msgs.push({ role: m[1].toLowerCase(), content: m[2] });
        } else if (msgs.length) msgs[msgs.length - 1].content += "\n" + line;
        else throw new Error(`Line ${i + 1} must start User/Assistant/System: / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0627\u0644\u0633\u0637\u0631 ${i + 1} \u0628\u0640 User/Assistant/System:`);
      }
      return out([R("Chat messages", pretty(msgs), "\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629", true)]);
    }
    if (id === "batch-prompt-splitter") {
      const rows = req(v.records, "records").split(/\r?\n/);
      if (rows.at(-1) === "") rows.pop();
      const n = finite(v.batchSize, "batchSize");
      if (!Number.isSafeInteger(n) || n < 1) throw new Error("batchSize must be a positive whole number / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u062D\u062C\u0645 \u0627\u0644\u062F\u0641\u0639\u0629 \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u0648\u062C\u0628\u064B\u0627");
      if (!rows.length || rows.some((x) => !x.trim())) throw new Error("Blank prompt records are rejected; provide one non-empty prompt per line / \u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0641\u0627\u0631\u063A\u0629\u061B \u0623\u062F\u062E\u0644 \u0645\u0637\u0627\u0644\u0628\u0629 \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629 \u0641\u064A \u0643\u0644 \u0633\u0637\u0631");
      const batches = Array.from({ length: Math.ceil(rows.length / n) }, (_, j) => `Batch ${j + 1}:
${rows.slice(j * n, (j + 1) * n).join("\n")}`);
      return out([R("Batches", batches.join("\n\n"), "\u0627\u0644\u062F\u0641\u0639\u0627\u062A", true)], P2("One prompt per line; blank records are rejected. A final newline is ignored.", "\u0645\u0637\u0627\u0644\u0628\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u064A \u0643\u0644 \u0633\u0637\u0631\u061B \u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0641\u0627\u0631\u063A\u0629. \u064A\u062A\u0645 \u062A\u062C\u0627\u0647\u0644 \u0645\u062D\u0631\u0641 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0623\u062E\u064A\u0631."));
    }
    if (id === "retrieval-context-builder") {
      const a = json(v.snippets, "snippets"), max = Math.floor(finite(v.maxChars, "maxChars"));
      if (!Array.isArray(a) || max < 1) throw new Error("snippets must be an array and maxChars must be positive / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0645\u0635\u0641\u0648\u0641\u0629 \u0648\u0627\u0644\u062D\u062F \u0645\u0648\u062C\u0628\u064B\u0627");
      let s = "";
      for (const x of a) {
        if (!x || typeof x !== "object") throw new Error("Each snippet must be an object / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0643\u0644 \u0645\u0642\u0637\u0639 \u0643\u0627\u0626\u0646\u064B\u0627");
        const part = `[${x.label || "Snippet"}]
${req(String(x.text ?? ""), "snippet text")}
`;
        if (s.length + part.length > max) break;
        s += part;
      }
      return out([R("Bounded context", s.trim(), "\u0627\u0644\u0633\u064A\u0627\u0642 \u0627\u0644\u0645\u062D\u062F\u0648\u062F", true)]);
    }
    if (id === "eval-dataset-builder") {
      const a = json(v.cases, "cases");
      if (!Array.isArray(a)) throw new Error("cases must be an array / \u0627\u0644\u062D\u0627\u0644\u0627\u062A \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0645\u0635\u0641\u0648\u0641\u0629");
      return out([R("Evaluation JSONL", a.map((x) => JSON.stringify(x)).join("\n"), "JSONL \u0627\u0644\u062A\u0642\u064A\u064A\u0645", true)]);
    }
    if (id === "eval-rubric-builder") {
      const scale = Math.floor(finite(v.scale, "scale"));
      if (scale < 1) throw new Error("scale must be positive / \u0627\u0644\u0645\u0642\u064A\u0627\u0633 \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0648\u062C\u0628\u064B\u0627");
      const criteria = req(v.criteria, "criteria").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
      return out([R("Rubric JSON", pretty({ scale, criteria }), "JSON \u0645\u0639\u064A\u0627\u0631 \u0627\u0644\u062A\u0642\u064A\u064A\u0645", true)]);
    }
    if (id === "agent-workflow-builder" || id === "agent-task-decomposer") {
      const lines = req(v.steps, "steps").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
      const tasks = lines.map((task, i) => ({ id: `task-${i + 1}`, task, dependencies: i ? [`task-${i}`] : [] }));
      const note = id === "agent-task-decomposer" ? P2("Structures the steps you provide; it does not use AI to discover or decompose hidden subtasks.", "\u064A\u0646\u0638\u0645 \u0627\u0644\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0642\u062F\u0645\u0647\u0627\u061B \u0648\u0644\u0627 \u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0623\u0648 \u062A\u0641\u0643\u064A\u0643 \u0645\u0647\u0627\u0645 \u0641\u0631\u0639\u064A\u0629 \u0645\u062E\u0641\u064A\u0629.") : local;
      return out([R("Structured tasks", pretty({ goal: v.goal || void 0, tasks }), "\u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u0646\u0638\u0645\u0629", true)], note);
    }
    if (id === "mcp-config-builder") {
      const args = json(v.args || "[]", "args"), env = json(v.env || "{}", "env");
      if (!Array.isArray(args) || !env || Array.isArray(env)) throw new Error("args must be array and env object / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 args \u0645\u0635\u0641\u0648\u0641\u0629 \u0648env \u0643\u0627\u0626\u0646\u064B\u0627");
      return out([R("MCP configuration", pretty({ mcpServers: { [req(v.serverName, "serverName")]: { command: req(v.command, "command"), args, env } } }), "\u0625\u0639\u062F\u0627\u062F MCP", true)]);
    }
    if (id === "openapi-endpoint-explorer") {
      const s = json(v.spec, "OpenAPI spec"), paths = s.paths;
      if (typeof s.openapi !== "string" || !/^3\.(?:0|1)\.\d+$/.test(s.openapi) || !paths || typeof paths !== "object" || Array.isArray(paths)) throw new Error("Only OpenAPI 3.0.x and 3.1.x JSON specs with a paths object are supported / \u064A\u062F\u0639\u0645 \u0641\u0642\u0637 \u0645\u0648\u0627\u0635\u0641\u0627\u062A JSON \u0645\u0646 OpenAPI 3.0.x \u0623\u0648 3.1.x \u0645\u0639 \u0643\u0627\u0626\u0646 paths");
      const rows = [];
      for (const [path, item] of Object.entries(paths)) {
        for (const [method, op] of Object.entries(item)) {
          if (["get", "post", "put", "patch", "delete", "head", "options", "trace"].includes(method)) rows.push(`${method.toUpperCase()} ${path} \u2014 ${op.operationId || ""} \u2014 ${op.summary || ""}`);
        }
      }
      return out([R("Endpoints", rows.join("\n") || "No endpoints / \u0644\u0627 \u0646\u0642\u0627\u0637 \u0646\u0647\u0627\u064A\u0629", "\u0646\u0642\u0627\u0637 \u0627\u0644\u0646\u0647\u0627\u064A\u0629", true)], P2("Lists paths and methods only; it does not expand parameters, schemas, or execute requests.", "\u064A\u0633\u0631\u062F \u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0637\u0631\u0642 \u0641\u0642\u0637\u061B \u0644\u0627 \u064A\u0648\u0633\u0651\u0639 \u0627\u0644\u0645\u0639\u0644\u0645\u0627\u062A \u0623\u0648 \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0648\u0644\u0627 \u064A\u0646\u0641\u0651\u0630 \u0627\u0644\u0637\u0644\u0628\u0627\u062A."));
    }
    if (id === "api-request-builder") {
      const method = req(v.method, "method").toUpperCase(), url = req(v.url, "url");
      if (!/^[!#$%&'*+\-.^_`|~0-9A-Z]+$/.test(method)) throw new Error("Invalid HTTP method token / \u0631\u0645\u0632 \u0637\u0631\u064A\u0642\u0629 HTTP \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
      let parsed;
      try {
        parsed = new URL(url);
      } catch {
        throw new Error("Enter a valid absolute HTTP or HTTPS URL / \u0623\u062F\u062E\u0644 \u0631\u0627\u0628\u0637 HTTP \u0623\u0648 HTTPS \u0645\u0637\u0644\u0642\u064B\u0627 \u0648\u0635\u0627\u0644\u062D\u064B\u0627");
      }
      if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error("Use an HTTP or HTTPS URL without embedded credentials / \u0627\u0633\u062A\u062E\u062F\u0645 \u0631\u0627\u0628\u0637 HTTP \u0623\u0648 HTTPS \u062F\u0648\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0639\u062A\u0645\u0627\u062F \u0645\u0636\u0645\u0651\u0646\u0629");
      const h = json(v.headers || "{}", "headers"), body = v.body?.trim() ? json(v.body, "body") : void 0, validHeaderValue = (value) => typeof value === "string" || typeof value === "number" || typeof value === "boolean" ? /^[\t\x20-\x7e\x80-\xff]*$/.test(String(value)) : false;
      if (!h || typeof h !== "object" || Array.isArray(h) || Object.entries(h).some(([k, val]) => !/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/.test(k) || !validHeaderValue(val))) throw new Error("Headers must use RFC token names and valid scalar values without control characters / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062A\u0631\u0648\u064A\u0633\u0627\u062A \u0623\u0633\u0645\u0627\u0621 RFC \u0648\u0642\u064A\u0645\u064B\u0627 \u0628\u0633\u064A\u0637\u0629 \u0635\u0627\u0644\u062D\u0629 \u0628\u0644\u0627 \u0645\u062D\u0627\u0631\u0641 \u062A\u062D\u0643\u0645");
      const shell = (x) => `'${x.replace(/'/g, "'\\''")}'`;
      const curl = `curl -X ${method} ${shell(url)}${Object.entries(h).map(([k, val]) => ` -H ${shell(`${k}: ${val}`)}`).join("")}${body !== void 0 ? ` --data ${shell(JSON.stringify(body))}` : ""}`;
      const fetch2 = `fetch(${JSON.stringify(url)}, { method: ${JSON.stringify(method)}, headers: ${pretty(h)}${body !== void 0 ? `, body: JSON.stringify(${pretty(body)})` : ""} })`;
      return out([R("cURL", curl, "cURL", true), R("Browser fetch", fetch2, "fetch \u0644\u0644\u0645\u062A\u0635\u0641\u062D", true)]);
    }
    if (id === "response-json-extractor") {
      const t = req(v.text, "text");
      if (t.length > 1e6) throw new Error("Response is too large to extract JSON (maximum 1,000,000 characters) / \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0643\u0628\u064A\u0631\u0629 \u062C\u062F\u064B\u0627 \u0644\u0627\u0633\u062A\u062E\u0631\u0627\u062C JSON");
      const m = t.match(/```(?:json)?\s*([\s\S]*?)```/i), raw2 = m?.[1]?.trim();
      if (raw2 === void 0) {
        const embedded = firstEmbeddedJson(t);
        return out([R("Extracted JSON", pretty(embedded), "JSON \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C", true)], P2("Extracts the first embedded JSON block/object or array; it does not resolve a nested path.", "\u064A\u0633\u062A\u062E\u0631\u062C \u0623\u0648\u0644 \u0643\u062A\u0644\u0629 \u0623\u0648 \u0643\u0627\u0626\u0646 \u0623\u0648 \u0645\u0635\u0641\u0648\u0641\u0629 JSON \u0645\u0636\u0645\u0651\u0646\u0629\u061B \u0648\u0644\u0627 \u064A\u062D\u0644 \u0645\u0633\u0627\u0631\u064B\u0627 \u0645\u062A\u062F\u0627\u062E\u0644\u064B\u0627."));
      }
      return out([R("Extracted JSON", pretty(json(raw2, "extracted JSON")), "JSON \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C", true)], P2("Extracts the first embedded JSON block/object or array; it does not resolve a nested path.", "\u064A\u0633\u062A\u062E\u0631\u062C \u0623\u0648\u0644 \u0643\u062A\u0644\u0629 \u0623\u0648 \u0643\u0627\u0626\u0646 \u0623\u0648 \u0645\u0635\u0641\u0648\u0641\u0629 JSON \u0645\u0636\u0645\u0651\u0646\u0629\u061B \u0648\u0644\u0627 \u064A\u062D\u0644 \u0645\u0633\u0627\u0631\u064B\u0627 \u0645\u062A\u062F\u0627\u062E\u0644\u064B\u0627."));
    }
    if (id === "secret-redactor") {
      const t = req(v.text, "text"), red = t.replace(/(Authorization\s*:\s*(?:Bearer|Basic)\s+)[^\r\n]+/gi, "$1[REDACTED]").replace(/((["']?)(?:(?:aws[_-]?)?secret[_-]?(?:access[_-]?)?key|(?:aws[_-]?)?access[_-]?key[_-]?id|api[_-]?key|access[_-]?token|refresh[_-]?token|github[_-]?(?:token|pat)|token|secret|password)(["']?)\s*[:=]\s*)("[^"]*"|'[^']*'|[^\s,;]+)/gi, "$1[REDACTED]").replace(/\b(AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|sk-[A-Za-z0-9_-]{8,}|AIza[\w-]{10,}|gh[a-z]_[A-Za-z0-9_]{20,255}|github_pat_[A-Za-z0-9_]{20,255})\b/g, "[REDACTED]").replace(/-----BEGIN [^-]+-----[\s\S]*?(?:-----END [^-]+-----|$)/g, "[REDACTED PRIVATE KEY]");
      return out([R("Redacted text", red, "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0646\u0642\u062D", true), R("Method note", "Heuristic patterns only; review manually for secrets not matching these patterns.", "\u0645\u0644\u0627\u062D\u0638\u0629 \u0627\u0644\u0637\u0631\u064A\u0642\u0629")]);
    }
    if (id === "model-output-comparator") {
      const a = req(v.actual, "actual"), b = req(v.expected, "expected"), similarity = compareLines(a, b).similarity;
      return out([R("Line differences", diff(b, a), "\u0641\u0631\u0648\u0642 \u0627\u0644\u0623\u0633\u0637\u0631", true), R("Line similarity", `${(similarity * 100).toFixed(2)}%`, "\u062A\u0634\u0627\u0628\u0647 \u0627\u0644\u0623\u0633\u0637\u0631")]);
    }
    if (id === "prompt-dataset-cleaner") {
      const lines = req(v.jsonl, "jsonl").split(/\r?\n/).map((x) => x.trim()).filter(Boolean), seen = /* @__PURE__ */ new Set(), valid = [], bad = [];
      for (const line of lines) {
        try {
          const parsed = JSON.parse(line), check = (x) => {
            if (typeof x === "number" && (!Number.isFinite(x) || Number.isInteger(x) && !Number.isSafeInteger(x))) throw new Error("unsafe number");
            if (Array.isArray(x)) x.forEach(check);
            else if (x && typeof x === "object") Object.values(x).forEach(check);
          };
          check(parsed);
          const normalized = JSON.stringify(canonical(parsed));
          if (normalized === void 0) throw new Error("unsupported JSON");
          if (v.deduplicate?.toLowerCase() === "true" && seen.has(normalized)) continue;
          seen.add(normalized);
          valid.push(normalized);
        } catch {
          bad.push(line);
        }
      }
      if (bad.length && valid.length === 0) throw new Error("JSONL contains no safely representable records / \u0644\u0627 \u062A\u062D\u062A\u0648\u064A JSONL \u0639\u0644\u0649 \u0633\u062C\u0644\u0627\u062A \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0645\u062B\u064A\u0644 \u0628\u0623\u0645\u0627\u0646");
      return out([R("Output JSONL", valid.join("\n"), "JSONL \u0627\u0644\u0646\u0627\u062A\u062C", true), R("Counts", `input ${lines.length}; output ${valid.length}; invalid ${bad.length}`, "\u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A")], P2("JSON numbers use JavaScript double precision; finite fractional values are retained, while non-finite or unsafe integers are rejected.", "\u062A\u0633\u062A\u062E\u062F\u0645 \u0623\u0631\u0642\u0627\u0645 JSON \u062F\u0642\u0629 JavaScript \u0627\u0644\u062B\u0646\u0627\u0626\u064A\u0629\u061B \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0643\u0633\u0648\u0631 \u0627\u0644\u0645\u062D\u062F\u0648\u062F\u0629\u060C \u0648\u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0623\u0639\u062F\u0627\u062F \u063A\u064A\u0631 \u0627\u0644\u0645\u062D\u062F\u0648\u062F\u0629 \u0623\u0648 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 \u063A\u064A\u0631 \u0627\u0644\u0622\u0645\u0646\u0629."));
    }
    if (id === "chat-payload-converter") {
      const a = json(v.messages, "messages");
      if (!Array.isArray(a) || a.some((x) => !x || typeof x.role !== "string" || typeof x.content !== "string" || !x.content.trim())) throw new Error("messages must contain non-empty string role/content objects / \u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0643\u0627\u0626\u0646\u0627\u062A role/content \u0646\u0635\u064A\u0629 \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629");
      const converted = v.direction === "toOpenAI" ? a.map((x) => ({ role: x.role === "system" ? "system" : x.role === "assistant" ? "assistant" : "user", content: x.content })) : { model: "claude-3-5-sonnet-20241022", max_tokens: 1024, messages: a.filter((x) => x.role !== "system").map((x) => ({ role: x.role === "assistant" ? "assistant" : "user", content: x.content })) };
      return out([R(v.direction === "toOpenAI" ? "OpenAI messages" : "Anthropic Messages payload", pretty(converted), "\u0627\u0644\u0631\u0633\u0627\u0626\u0644", true)]);
    }
    if (id === "embedding-vector-inspector") {
      const a = list(v.text, "vector");
      if (!a.length) throw new Error("Vector must not be empty / \u0627\u0644\u0645\u062A\u062C\u0647 \u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0641\u0627\u0631\u063A\u064B\u0627");
      const norm = Math.hypot(...a);
      if (!Number.isFinite(norm)) throw new Error("Vector is outside safe numeric range / \u0627\u0644\u0645\u062A\u062C\u0647 \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0622\u0645\u0646");
      return out([R("Dimensions", String(a.length), "\u0627\u0644\u0623\u0628\u0639\u0627\u062F"), R("L2 norm", String(norm), "\u0645\u0639\u064A\u0627\u0631 L2"), R("Minimum", String(Math.min(...a)), "\u0627\u0644\u0623\u062F\u0646\u0649"), R("Maximum", String(Math.max(...a)), "\u0627\u0644\u0623\u0642\u0635\u0649"), R("Mean", String(stableMean(a)), "\u0627\u0644\u0645\u062A\u0648\u0633\u0637"), R("Zero vector", norm === 0 ? "Yes / \u0646\u0639\u0645" : "No / \u0644\u0627", "\u0645\u062A\u062C\u0647 \u0635\u0641\u0631\u064A")]);
    }
    return out([R("Result", req(v.text, "text"), "\u0627\u0644\u0646\u062A\u064A\u062C\u0629", true)]);
  });
}
var dev = {
  "json-formatter": (v) => {
    const raw2 = req(v.text, "JSON");
    if (raw2.length > 25e4) throw new Error("JSON is too large to format / JSON \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627 \u0644\u0644\u062A\u0646\u0633\u064A\u0642");
    let depth = 0, quoted = false, escaped = false;
    for (const c of raw2) {
      if (quoted) {
        if (escaped) escaped = false;
        else if (c === "\\") escaped = true;
        else if (c === '"') quoted = false;
        continue;
      }
      if (c === '"') {
        quoted = true;
        continue;
      }
      if (c === "[" || c === "{") {
        if (++depth > 256) throw new Error("JSON nesting depth must not exceed 256 levels / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0639\u0645\u0642 \u062A\u062F\u0627\u062E\u0644 JSON \u200F256 \u0645\u0633\u062A\u0648\u0649");
      } else if (c === "]" || c === "}") depth = Math.max(0, depth - 1);
    }
    return out([R("Formatted JSON", pretty(json(raw2)), "JSON \u0645\u0646\u0633\u0642", true)]);
  },
  "json-to-csv": (v) => {
    const a = json(v.text);
    if (!Array.isArray(a) || !a.length || a.some((x) => !x || typeof x !== "object" || Array.isArray(x) || Object.values(x).some((v2) => v2 !== null && !["string", "number", "boolean"].includes(typeof v2) || typeof v2 === "number" && !Number.isFinite(v2)))) throw new Error("Expected a non-empty array of objects / \u062A\u0648\u0642\u0651\u0639 \u0645\u0635\u0641\u0648\u0641\u0629 \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629 \u0645\u0646 \u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062A");
    const keys = [...new Set(a.flatMap((x) => Object.keys(x)))];
    return out([R("CSV", [keys, ...a.map((x) => keys.map((k) => csvQuote(x[k])))].map((r) => r.join(",")).join("\n"), "CSV", true)]);
  },
  "csv-to-json": (v) => {
    const rows = parseCsv(req(v.text, "CSV"));
    if (rows.length < 2) throw new Error("CSV needs a header and at least one row / CSV \u064A\u062D\u062A\u0627\u062C \u0631\u0623\u0633\u064B\u0627 \u0648\u0635\u0641\u064B\u0627 \u0648\u0627\u062D\u062F\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");
    const h = rows[0];
    if (h.some((k) => !k.trim()) || new Set(h).size !== h.length) throw new Error("CSV headers must be nonempty and unique / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629 \u0648\u0641\u0631\u064A\u062F\u0629");
    if (rows.slice(1).some((r) => r.length !== h.length)) throw new Error("Every CSV row must match the header column count / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0639\u062F\u062F \u0623\u0639\u0645\u062F\u0629 \u0643\u0644 \u0635\u0641 \u0639\u062F\u062F \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646");
    return out([R("JSON", pretty(rows.slice(1).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])))), "JSON", true)]);
  },
  "url-encoder-decoder": (v) => {
    const s = present(v.text, "text"), mode = v.mode || "encode";
    if (!["encode", "decode"].includes(mode)) throw new Error("Choose encode or decode / \u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u0634\u0641\u064A\u0631 \u0623\u0648 \u0641\u0643 \u0627\u0644\u062A\u0634\u0641\u064A\u0631");
    if (mode === "encode") return out([R("Encoded", encodeURIComponent(s), "\u0645\u0634\u0641\u0651\u0631")], P2("Encodes raw URL-component text locally. Decode mode is separate and does not double-encode input.", "\u064A\u0634\u0641\u0651\u0631 \u0646\u0635 \u0645\u0643\u0648\u0651\u0646 \u0627\u0644\u0631\u0627\u0628\u0637 \u0645\u062D\u0644\u064A\u064B\u0627. \u0648\u0636\u0639 \u0641\u0643 \u0627\u0644\u062A\u0634\u0641\u064A\u0631 \u0645\u0646\u0641\u0635\u0644 \u0648\u0644\u0627 \u064A\u0639\u064A\u062F \u062A\u0634\u0641\u064A\u0631 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0645\u0631\u062A\u064A\u0646."));
    let decoded;
    try {
      decoded = decodeURIComponent(s);
    } catch {
      throw new Error("Malformed percent-encoded input / \u0627\u0644\u0646\u0635 \u064A\u062D\u062A\u0648\u064A \u062A\u0631\u0645\u064A\u0632\u064B\u0627 \u0645\u0626\u0648\u064A\u064B\u0627 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
    }
    return out([R("Decoded", decoded, "\u0645\u0641\u0643\u0648\u0643")], P2("Decodes percent-encoded URL-component text locally.", "\u064A\u0641\u0643 \u062A\u0631\u0645\u064A\u0632 \u0646\u0635 \u0645\u0643\u0648\u0651\u0646 \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0634\u0641\u0651\u0631 \u0645\u0626\u0648\u064A\u064B\u0627 \u0645\u062D\u0644\u064A\u064B\u0627."));
  },
  "html-escape-unescape": (v) => {
    const s = req(v.text, "text"), e = s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" })[c]), entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\xA0", copy: "\xA9", reg: "\xAE", trade: "\u2122", hellip: "\u2026", ndash: "\u2013", mdash: "\u2014", lsquo: "\u2018", rsquo: "\u2019", ldquo: "\u201C", rdquo: "\u201D", bull: "\u2022", euro: "\u20AC", pound: "\xA3", yen: "\xA5", cent: "\xA2", sect: "\xA7", para: "\xB6", deg: "\xB0", times: "\xD7", divide: "\xF7", plusmn: "\xB1", micro: "\xB5", middot: "\xB7", laquo: "\xAB", raquo: "\xBB", eacute: "\xE9", aacute: "\xE1", agrave: "\xE0", uuml: "\xFC", ouml: "\xF6", ntilde: "\xF1", ccedil: "\xE7" };
    const u = s.replace(/&(#(?:x[0-9a-f]+|[0-9]+)|[A-Za-z][A-Za-z0-9]*);/gi, (whole, key) => {
      if (key.toLowerCase() in entities) return entities[key.toLowerCase()];
      const numeric = key.slice(1), n = numeric.toLowerCase().startsWith("x") ? parseInt(numeric.slice(1), 16) : parseInt(numeric, 10);
      return Number.isInteger(n) && n >= 0 && n <= 1114111 && !(n >= 55296 && n <= 57343) ? String.fromCodePoint(n) : whole;
    });
    return out([R("Escaped", e, "\u0645\u0647\u0631\u0648\u0628"), R("Unescaped", u, "\u0645\u0641\u0643\u0648\u0643")], P2("Unescapes common HTML named entities and numeric references; named-entity coverage is intentionally a practical subset of HTML5.", "\u064A\u0641\u0643 \u0643\u064A\u0627\u0646\u0627\u062A HTML \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639 \u0627\u0644\u0631\u0642\u0645\u064A\u0629\u061B \u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0645\u062C\u0645\u0648\u0639\u0629 \u0639\u0645\u0644\u064A\u0629 \u0641\u0631\u0639\u064A\u0629 \u0645\u0646 HTML5."));
  },
  "markdown-table-maker": (v) => {
    const rows = parseCsv(req(v.text, "delimited rows"));
    if (!rows.length) throw new Error("No rows found / \u0644\u0645 \u062A\u0648\u062C\u062F \u0635\u0641\u0648\u0641");
    const width = Math.max(...rows.map((r) => r.length)), norm = rows.map((r) => [...r, ...Array(width - r.length).fill("")]), cell = (x) => escapeMarkdownPipes(x).replace(/\r?\n/g, "<br>");
    return out([R("Markdown table", `| ${norm[0].map(cell).join(" | ")} |
| ${norm[0].map(() => "-").join(" | ")} |
${norm.slice(1).map((r) => `| ${r.map(cell).join(" | ")} |`).join("\n")}`, "\u062C\u062F\u0648\u0644 Markdown", true)]);
  },
  "slug-generator": (v) => {
    const slug = req(v.text, "text").toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    if (!slug) throw new Error("Input must contain a letter or number / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0639\u0644\u0649 \u062D\u0631\u0641 \u0623\u0648 \u0631\u0642\u0645");
    return out([R("Slug", slug, "\u0627\u0644\u0645\u0639\u0631\u0651\u0641")]);
  },
  "sort-lines": (v) => {
    const raw2 = req(v.text, "text"), term = raw2.match(/(\r?\n)$/)?.[1] || "", body = term ? raw2.slice(0, -term.length) : raw2, sep = body.includes("\r\n") ? "\r\n" : "\n";
    return out([R("Sorted lines", body.split(/\r?\n/).sort((a, b) => a.localeCompare(b)).join(sep) + term, "\u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u0645\u0631\u062A\u0628\u0629", true)]);
  },
  "dedupe-lines": (v) => out([R("Unique lines", [...new Set(req(v.text, "text").split(/\r?\n/))].join("\n"), "\u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u0641\u0631\u064A\u062F\u0629", true)]),
  "whitespace-cleaner": (v) => out([R("Clean text", req(v.text, "text").replace(/\r\n?/g, "\n").replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim(), "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0646\u0638\u0641", true)]),
  "find-replace": (v) => out([R("Replaced text", req(v.text, "text").split(req(v.find, "find")).join(v.replace ?? ""), "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0633\u062A\u0628\u062F\u0644", true)]),
  "email-extractor": (v) => out([R("Emails", [...new Set((req(v.text, "text").match(/(?<![.A-Za-z0-9_-])[A-Za-z0-9][A-Za-z0-9.+-]*@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g) || []).filter((x) => {
    const [local2, domain] = x.split("@");
    return !local2.startsWith(".") && !local2.endsWith(".") && !local2.includes("..") && !domain.split(".").some((l) => !l || l.startsWith("-") || l.endsWith("-"));
  }))].join("\n") || "None / \u0644\u0627 \u064A\u0648\u062C\u062F", "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A")], P2("Extracts ASCII-style email addresses with a final alphabetic domain label of at least two characters; it is not a full RFC mailbox parser.", "\u064A\u0633\u062A\u062E\u0631\u062C \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0631\u064A\u062F \u0628\u0635\u064A\u063A\u0629 ASCII \u0630\u0627\u062A \u0646\u0637\u0627\u0642 \u0623\u062E\u064A\u0631 \u0645\u0646 \u062D\u0631\u0641\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u061B \u0648\u0644\u064A\u0633 \u0645\u062D\u0644\u0644\u064B\u0627 \u0643\u0627\u0645\u0644\u064B\u0627 \u0644\u0645\u0639\u064A\u0627\u0631 RFC.")),
  "url-extractor": (v) => out([R("URLs", [...new Set((req(v.text, "text").match(/https?:\/\/[^\s<>"']+/g) || []).map((x) => {
    let y = x;
    for (const [o, c] of [[")", "("], ["]", "["], ["}", "{"]]) while (y.endsWith(o) && (y.match(new RegExp("\\" + o, "g")) || []).length > (y.match(new RegExp("\\" + c, "g")) || []).length) y = y.slice(0, -1);
    return y;
  }))].join("\n") || "None / \u0644\u0627 \u064A\u0648\u062C\u062F", "\u0627\u0644\u0631\u0648\u0627\u0628\u0637")], P2("Preserves terminal punctuation because it can be part of a URL; unmatched closing brackets are removed.", "\u064A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u0631\u0642\u064A\u0645 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0644\u0623\u0646\u0647\u0627 \u0642\u062F \u062A\u0643\u0648\u0646 \u062C\u0632\u0621\u064B\u0627 \u0645\u0646 \u0627\u0644\u0631\u0627\u0628\u0637\u061B \u0648\u062A\u064F\u0632\u0627\u0644 \u0627\u0644\u0623\u0642\u0648\u0627\u0633 \u0627\u0644\u062E\u062A\u0627\u0645\u064A\u0629 \u063A\u064A\u0631 \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629.")),
  "word-frequency": (v) => {
    const m = /* @__PURE__ */ new Map();
    for (const w of req(v.text, "text").toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || []) m.set(w, (m.get(w) || 0) + 1);
    return out([R("Word frequency", [...m].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}: ${n}`).join("\n"), "\u062A\u0643\u0631\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0627\u062A", true)]);
  },
  "character-frequency": (v) => {
    const m = /* @__PURE__ */ new Map();
    for (const c of req(v.text, "text")) m.set(c, (m.get(c) || 0) + 1);
    return out([R("Character frequency", [...m].map(([k, n]) => `${JSON.stringify(k)}: ${n}`).join("\n"), "\u062A\u0643\u0631\u0627\u0631 \u0627\u0644\u0623\u062D\u0631\u0641", true)]);
  },
  "unicode-inspector": (v) => out([R("Unicode code points", [...rawReq(v.text, "text")].map((c) => `${JSON.stringify(c)} U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join("\n"), "\u0646\u0642\u0627\u0637 Unicode", true)]),
  "lorem-ipsum-generator": (v) => {
    const raw2 = finite(v.paragraphs || "1", "paragraphs");
    if (!Number.isInteger(raw2) || raw2 < 1 || raw2 > 20) throw new Error("Paragraph count must be a whole number from 1 to 20 / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0639\u062F\u062F \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u0646 1 \u0625\u0644\u0649 20");
    const n = raw2;
    return out([R("Lorem ipsum", Array.from({ length: n }, (_, i) => `Paragraph ${i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer feugiat, sapien at facilisis tincidunt, nibh lorem volutpat nisl.`).join("\n\n"), "\u0644\u0648\u0631\u064A\u0645 \u0625\u064A\u0628\u0633\u0648\u0645", true)]);
  },
  "uuid-generator": () => {
    if (!globalThis.crypto?.randomUUID) throw new Error("Secure UUID generation is unavailable / \u0625\u0646\u0634\u0627\u0621 UUID \u0622\u0645\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D");
    return out([R("UUID", globalThis.crypto.randomUUID(), "\u0627\u0644\u0645\u0639\u0631\u0651\u0641 UUID")]);
  },
  "sha256-hash": async (v) => {
    const d = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(present(v.text, "text")));
    return out([R("SHA-256", Array.from(new Uint8Array(d), (x) => x.toString(16).padStart(2, "0")).join(""), "\u062A\u062C\u0632\u0626\u0629 SHA-256")]);
  },
  "jwt-decoder": (v) => {
    const segments = req(v.text, "JWT").split(".");
    if (segments.length !== 3 || segments.slice(0, 2).some((x) => !x) || segments.some((x) => x.length % 4 === 1) || segments.some((x, i) => i === 2 ? !/^[A-Za-z0-9_-]*$/.test(x) : !/^[A-Za-z0-9_-]+$/.test(x))) throw new Error("JWT must have three base64url segments; only the signature may be empty / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A JWT \u062B\u0644\u0627\u062B\u0629 \u0645\u0642\u0627\u0637\u0639 base64url\u060C \u0648\u064A\u0633\u0645\u062D \u0628\u0641\u0631\u0627\u063A \u0627\u0644\u062A\u0648\u0642\u064A\u0639 \u0641\u0642\u0637");
    const decodeJson = (segment, kind) => {
      try {
        const value = JSON.parse(decodeBase64Utf8(segment.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - segment.length % 4) % 4)));
        if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
        return value;
      } catch {
        throw new Error(`JWT ${kind} must decode to a JSON object / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0641\u0643 ${kind} \u0641\u064A JWT \u0625\u0644\u0649 \u0643\u0627\u0626\u0646 JSON`);
      }
    };
    const header = decodeJson(segments[0], "header"), payload = decodeJson(segments[1], "payload"), alg = header.alg;
    if (typeof alg !== "string" || !alg) throw new Error("JWT header must contain a non-empty alg string / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A \u0631\u0623\u0633 JWT \u0639\u0644\u0649 alg \u0646\u0635\u064A \u063A\u064A\u0631 \u0641\u0627\u0631\u063A");
    if (!segments[2] && alg !== "none" || segments[2] && alg === "none") throw new Error("An empty signature is valid only with alg=none, which must have no signature bytes / \u0644\u0627 \u064A\u0643\u0648\u0646 \u0627\u0644\u062A\u0648\u0642\u064A\u0639 \u0627\u0644\u0641\u0627\u0631\u063A \u0635\u0627\u0644\u062D\u064B\u0627 \u0625\u0644\u0627 \u0645\u0639 alg=none \u062F\u0648\u0646 \u0628\u0627\u064A\u062A\u0627\u062A \u062A\u0648\u0642\u064A\u0639");
    if (segments[2]) {
      try {
        atob(segments[2].replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - segments[2].length % 4) % 4));
      } catch {
        throw new Error("JWT signature segment is malformed base64url / \u0645\u0642\u0637\u0639 \u062A\u0648\u0642\u064A\u0639 JWT \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0628\u0635\u064A\u063A\u0629 base64url");
      }
    }
    return out([R("Header", pretty(header), "\u0627\u0644\u0631\u0623\u0633", true), R("Payload", pretty(payload), "\u0627\u0644\u062D\u0645\u0648\u0644\u0629", true)], P2("Decode only; the cryptographic signature is not verified.", "\u0641\u0643 \u062A\u0631\u0645\u064A\u0632 \u0641\u0642\u0637\u061B \u0644\u0627 \u064A\u062A\u0645 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0648\u0642\u064A\u0639 \u0627\u0644\u062A\u0634\u0641\u064A\u0631\u064A."));
  },
  "env-file-validator": (v) => {
    const rows = req(v.text, "env").split(/\r?\n/), keys = /* @__PURE__ */ new Set(), bad = [];
    for (const [i, line] of rows.entries()) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const m = trimmed.replace(/^export\s+/, "").match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if (!m) bad.push(`line ${i + 1}`);
      else {
        const value = m[2].trim();
        if ((value.startsWith('"') || value.startsWith("'")) && (value.length < 2 || value[value.length - 1] !== value[0] || value.slice(1, -1).includes("\0"))) bad.push(`line ${i + 1} unterminated quote`);
        else if (keys.has(m[1])) bad.push(`line ${i + 1} duplicate ${m[1]}`);
        else keys.add(m[1]);
      }
    }
    if (bad.length) throw new Error(`Malformed or duplicate .env rows: ${bad.join(", ")} / \u0635\u0641\u0648\u0641 env \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0623\u0648 \u0645\u0643\u0631\u0631\u0629`);
    return out([R("Valid entries", String(keys.size), "\u0627\u0644\u0625\u062F\u062E\u0627\u0644\u0627\u062A \u0627\u0644\u0635\u0627\u0644\u062D\u0629")]);
  },
  "api-response-flattener": (v) => {
    const x = json(v.text), o = /* @__PURE__ */ Object.create(null);
    const walk = (z2, k = "") => {
      if (z2 && typeof z2 === "object") {
        const entries = Array.isArray(z2) ? z2.map((value, i) => [String(i), value]) : Object.entries(z2);
        if (entries.length === 0) {
          o[k || "/"] = Array.isArray(z2) ? [] : {};
          return;
        }
        for (const [a, b] of entries) {
          const escaped = String(a).replace(/~/g, "~0").replace(/\//g, "~1");
          walk(b, `${k}/${escaped}`);
        }
      } else o[k || "/"] = z2;
    };
    walk(x);
    return out([R("Flattened JSON (JSON Pointer paths)", pretty(o), "JSON \u0627\u0644\u0645\u0633\u0637\u062D \u0628\u0645\u0633\u0627\u0631\u0627\u062A JSON Pointer", true)]);
  },
  "xml-formatter": (v) => out([R("Formatted XML", formatXml(v.text), "XML \u0645\u0646\u0633\u0642", true)], P2("Checks a single root and matching tag nesting, preserving text and attributes; this is not an XML schema validator.", "\u064A\u062A\u062D\u0642\u0642 \u0645\u0646 \u0648\u062C\u0648\u062F \u062C\u0630\u0631 \u0648\u0627\u062D\u062F \u0648\u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0648\u0633\u0648\u0645 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0646\u0635 \u0648\u0627\u0644\u0633\u0645\u0627\u062A\u061B \u0648\u0644\u0627 \u064A\u0642\u0648\u0645 \u0628\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0645\u062E\u0637\u0637 XML.")),
  "cron-expression-explainer": (v) => {
    const p = req(v.text, "cron").trim().split(/\s+/);
    if (p.length !== 5) throw new Error("Use five cron fields: minute hour day-of-month month day-of-week / \u0627\u0633\u062A\u062E\u062F\u0645 \u062E\u0645\u0633\u0629 \u062D\u0642\u0648\u0644 cron");
    [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]].forEach(([min, max], i) => validateCronField(p[i], min, max));
    const labels = ["Minute (0-59)", "Hour (0-23)", "Day of month (1-31)", "Month (1-12)", "Day of week (0-7)"];
    return out([R("Field explanation", p.map((x, i) => `${labels[i]}: ${x}`).join("\n"), "\u0634\u0631\u062D \u0627\u0644\u062D\u0642\u0648\u0644", true)], P2("Validates numeric five-field cron syntax and echoes each field; it does not calculate future run times.", "\u064A\u062A\u062D\u0642\u0642 \u0645\u0646 \u0635\u064A\u063A\u0629 cron \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0630\u0627\u062A \u0627\u0644\u062D\u0642\u0648\u0644 \u0627\u0644\u062E\u0645\u0633\u0629 \u0648\u064A\u0639\u0631\u0636 \u0627\u0644\u062D\u0642\u0648\u0644\u061B \u0648\u0644\u0627 \u064A\u062D\u0633\u0628 \u0623\u0648\u0642\u0627\u062A \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644\u064A\u0629."));
  }
};
for (const [id, run] of Object.entries(dev)) {
  let fields = id === "uuid-generator" ? [] : one(), smoke = id === "uuid-generator" ? {} : { text: "hello world" };
  if (id === "json-formatter") smoke.text = '{"ok":true}';
  if (id === "json-to-csv") smoke.text = '[{"a":1,"b":"x"}]';
  if (id === "csv-to-json") smoke.text = "a,b\n1,x";
  if (id === "markdown-table-maker") smoke.text = "Name,Age\nAda,30";
  if (id === "find-replace") {
    fields = [text2("text", "Text", "\u0627\u0644\u0646\u0635"), text2("find", "Find", "\u0627\u0644\u0628\u062D\u062B", "text"), text2("replace", "Replacement", "\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644", "text")];
    Object.assign(smoke, { find: "hello", replace: "hi" });
  }
  if (id === "embedding-vector-inspector") {
    fields = [text2("text", "Vector", "\u0627\u0644\u0645\u062A\u062C\u0647")];
    smoke = { text: "1,0,-2,3" };
  }
  if (id === "chat-payload-converter") {
    fields = [f("messages", "Messages JSON", "JSON \u0627\u0644\u0631\u0633\u0627\u0626\u0644"), select2("direction", "Direction", "\u0627\u0644\u0627\u062A\u062C\u0627\u0647", [{ value: "toAnthropic", label: L("OpenAI \u2192 Anthropic", "OpenAI \u2190 Anthropic") }, { value: "toOpenAI", label: L("Anthropic \u2192 OpenAI", "Anthropic \u2190 OpenAI") }])];
    smoke = { messages: '[{"role":"user","content":"Hi"}]', direction: "toAnthropic" };
  }
  if (id === "url-encoder-decoder") {
    fields = [text2("text", "Text", "\u0627\u0644\u0646\u0635"), select2("mode", "Operation", "\u0627\u0644\u0639\u0645\u0644\u064A\u0629", [{ value: "encode", label: L("Encode", "\u062A\u0634\u0641\u064A\u0631") }, { value: "decode", label: L("Decode", "\u0641\u0643 \u0627\u0644\u062A\u0634\u0641\u064A\u0631") }])];
    smoke = { text: "hello world", mode: "encode" };
  }
  if (id === "jwt-decoder") smoke.text = "eyJhbGciOiJub25lIn0.eyJzdWIiOiIxIn0.";
  if (id === "env-file-validator") smoke.text = "APP_MODE=local\nPORT=3000";
  if (id === "api-response-flattener") smoke.text = '{"user":{"id":1},"items":[{"x":2}]}';
  if (id === "xml-formatter") smoke.text = "<root><item>one</item></root>";
  if (id === "cron-expression-explainer") smoke.text = "0 9 * * 1-5";
  if (id === "lorem-ipsum-generator") {
    fields = [num("paragraphs", "Paragraph count", "\u0639\u062F\u062F \u0627\u0644\u0641\u0642\u0631\u0627\u062A")];
    smoke = { paragraphs: "2" };
  }
  add(id, fields, smoke, run);
}
add("chat-payload-converter", [f("messages", "Messages JSON", "JSON \u0627\u0644\u0631\u0633\u0627\u0626\u0644"), select2("direction", "Direction", "\u0627\u0644\u0627\u062A\u062C\u0627\u0647", [{ value: "toAnthropic", label: L("OpenAI \u2192 Anthropic", "OpenAI \u2190 Anthropic") }, { value: "toOpenAI", label: L("Anthropic \u2192 OpenAI", "Anthropic \u2190 OpenAI") }])], { messages: '[{"role":"user","content":"Hi"}]', direction: "toAnthropic" }, (v) => {
  const input = json(v.messages, "messages");
  if (v.direction === "toOpenAI") {
    const isEnvelope = !!input && !Array.isArray(input) && typeof input === "object", envelope = isEnvelope ? input : { messages: input };
    if (!envelope || typeof envelope !== "object" || !Array.isArray(envelope.messages)) throw new Error("Anthropic input must be a messages array or envelope / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 Anthropic \u0645\u0635\u0641\u0648\u0641\u0629 \u0631\u0633\u0627\u0626\u0644 \u0623\u0648 \u063A\u0644\u0627\u0641\u064B\u0627");
    const system = envelope.system;
    const messages = [];
    if (system !== void 0) {
      if (!(typeof system === "string" || Array.isArray(system))) throw new Error("Anthropic system must be a string or content array / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 system \u0641\u064A Anthropic \u0646\u0635\u064B\u0627 \u0623\u0648 \u0645\u0635\u0641\u0648\u0641\u0629 \u0645\u062D\u062A\u0648\u0649");
      messages.push({ role: "system", content: system });
    }
    for (const x of envelope.messages) {
      if (!x || !["user", "assistant"].includes(x.role) || typeof x.content !== "string" && (!isEnvelope || !Array.isArray(x.content))) throw new Error("Anthropic messages support only user/assistant with string or block content / \u0631\u0633\u0627\u0626\u0644 Anthropic \u062A\u062F\u0639\u0645 user \u0648assistant \u0641\u0642\u0637 \u0645\u0639 \u0645\u062D\u062A\u0648\u0649 \u0646\u0635\u064A \u0623\u0648 \u0643\u062A\u0644");
      messages.push({ role: x.role, content: x.content });
    }
    return out([R("OpenAI messages", pretty(messages), "\u0627\u0644\u0631\u0633\u0627\u0626\u0644", true)]);
  }
  if (!Array.isArray(input) || input.some((x) => !x || !["system", "user", "assistant"].includes(x.role) || typeof x.content !== "string" || !x.content.trim())) throw new Error("OpenAI messages must use only system, user, or assistant with non-empty string content / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0633\u062A\u062E\u062F\u0645 \u0631\u0633\u0627\u0626\u0644 OpenAI \u0627\u0644\u0623\u062F\u0648\u0627\u0631 system \u0648user \u0648assistant \u0641\u0642\u0637 \u0645\u0639 \u0645\u062D\u062A\u0648\u0649 \u0646\u0635\u064A \u063A\u064A\u0631 \u0641\u0627\u0631\u063A");
  const systemMessages = input.filter((x) => x.role === "system").map((x) => x.content), converted = { model: "claude-3-5-sonnet-20241022", max_tokens: 1024, messages: input.filter((x) => x.role !== "system").map((x) => ({ role: x.role, content: x.content })) };
  if (systemMessages.length) converted.system = systemMessages.length === 1 ? systemMessages[0] : systemMessages;
  return out([R("Anthropic Messages payload", pretty(converted), "\u0627\u0644\u0631\u0633\u0627\u0626\u0644", true)]);
});
add("embedding-vector-inspector", [text2("text", "Vector", "\u0627\u0644\u0645\u062A\u062C\u0647")], { text: "1,0,-2,3" }, (v) => {
  const a = list(v.text, "vector");
  if (!a.length) throw new Error("Vector must not be empty / \u0627\u0644\u0645\u062A\u062C\u0647 \u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0641\u0627\u0631\u063A\u064B\u0627");
  const norm = Math.hypot(...a);
  if (!Number.isFinite(norm)) throw new Error("Vector is outside safe numeric range / \u0627\u0644\u0645\u062A\u062C\u0647 \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0622\u0645\u0646");
  return out([R("Dimensions", String(a.length), "\u0627\u0644\u0623\u0628\u0639\u0627\u062F"), R("L2 norm", String(norm), "\u0645\u0639\u064A\u0627\u0631 L2"), R("Minimum", String(Math.min(...a)), "\u0627\u0644\u0623\u062F\u0646\u0649"), R("Maximum", String(Math.max(...a)), "\u0627\u0644\u0623\u0642\u0635\u0649"), R("Mean", String(stableMean(a)), "\u0627\u0644\u0645\u062A\u0648\u0633\u0637"), R("Zero vector", norm === 0 ? "Yes / \u0646\u0639\u0645" : "No / \u0644\u0627", "\u0645\u062A\u062C\u0647 \u0635\u0641\u0631\u064A")]);
});
add("unit-price-comparator", [num("priceA", "Price A", "\u0627\u0644\u0633\u0639\u0631 \u0623"), num("quantityA", "Quantity A", "\u0627\u0644\u0643\u0645\u064A\u0629 \u0623"), num("priceB", "Price B", "\u0627\u0644\u0633\u0639\u0631 \u0628"), num("quantityB", "Quantity B", "\u0627\u0644\u0643\u0645\u064A\u0629 \u0628")], { priceA: "5", quantityA: "2", priceB: "8", quantityB: "4" }, (v) => {
  const pa = finite(v.priceA, "priceA"), qa = finite(v.quantityA, "quantityA"), pb = finite(v.priceB, "priceB"), qb = finite(v.quantityB, "quantityB");
  if (pa <= 0 || qa <= 0 || pb <= 0 || qb <= 0) throw new Error("Prices and quantities must be positive / \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0648\u0627\u0644\u0643\u0645\u064A\u0627\u062A \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0645\u0648\u062C\u0628\u0629");
  const a = pa / qa, b = pb / qb;
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error("Unit price is outside safe numeric range / \u0633\u0639\u0631 \u0627\u0644\u0648\u062D\u062F\u0629 \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0622\u0645\u0646");
  const shownA = Number(a.toFixed(4)), shownB = Number(b.toFixed(4));
  return out([R("Unit price A", a.toFixed(4), "\u0633\u0639\u0631 \u0627\u0644\u0648\u062D\u062F\u0629 \u0623"), R("Unit price B", b.toFixed(4), "\u0633\u0639\u0631 \u0627\u0644\u0648\u062D\u062F\u0629 \u0628"), R("Better value", shownA === shownB ? "Tie at displayed precision / \u062A\u0639\u0627\u062F\u0644 \u0628\u0627\u0644\u062F\u0642\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629" : shownA < shownB ? "A" : "B", "\u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0623\u0641\u0636\u0644")]);
});
add("business-days-calculator", [f("start", "Start date", "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0621", "date"), f("end", "End date", "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621", "date")], { start: "2025-01-01", end: "2025-01-10" }, (v) => {
  const start = req(v.start, "start"), end = req(v.end, "end");
  const valid = (x) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) return false;
    const [y, m, d] = x.split("-").map(Number), dt = /* @__PURE__ */ new Date(0);
    dt.setUTCHours(0, 0, 0, 0);
    dt.setUTCFullYear(y, m - 1, d);
    return dt.getUTCFullYear() === y && dt.getUTCMonth() + 1 === m && dt.getUTCDate() === d;
  };
  if (!valid(start) || !valid(end)) throw new Error("Invalid calendar date / \u062A\u0627\u0631\u064A\u062E \u062A\u0642\u0648\u064A\u0645\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  const a = /* @__PURE__ */ new Date(`${start}T00:00:00Z`), b = /* @__PURE__ */ new Date(`${end}T00:00:00Z`);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime()) || a > b) throw new Error("Invalid date range / \u0646\u0637\u0627\u0642 \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  let n = 0;
  for (const d = new Date(a); d <= b; d.setUTCDate(d.getUTCDate() + 1)) if (d.getUTCDay() > 0 && d.getUTCDay() < 6) n++;
  return out([R("Business days", String(n), "\u0623\u064A\u0627\u0645 \u0627\u0644\u0639\u0645\u0644")], P2("Weekend-only calculation; public holidays are not included.", "\u0627\u0644\u062D\u0633\u0627\u0628 \u064A\u0633\u062A\u0628\u0639\u062F \u0639\u0637\u0644\u0629 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0641\u0642\u0637\u061B \u0644\u0627 \u062A\u064F\u062D\u062A\u0633\u0628 \u0627\u0644\u0639\u0637\u0644\u0627\u062A \u0627\u0644\u0631\u0633\u0645\u064A\u0629."));
});
add("unix-timestamp-converter", [text2("value", "Unix timestamp or ISO date", "\u0637\u0627\u0628\u0639 Unix \u0623\u0648 \u062A\u0627\u0631\u064A\u062E ISO"), select2("unit", "Numeric timestamp unit", "\u0648\u062D\u062F\u0629 \u0627\u0644\u0637\u0627\u0628\u0639 \u0627\u0644\u0631\u0642\u0645\u064A", [{ value: "seconds", label: L("Seconds", "\u062B\u0648\u0627\u0646\u064D") }, { value: "milliseconds", label: L("Milliseconds", "\u0645\u064A\u0644\u064A \u062B\u0627\u0646\u064A\u0629") }])], { value: "0", unit: "seconds" }, (v) => {
  const s = req(v.value, "value").trim();
  let d;
  if (/^-?\d+$/.test(s)) {
    const n = Number(s);
    if (!Number.isSafeInteger(n)) throw new Error("Invalid timestamp / \u0627\u0644\u0637\u0627\u0628\u0639 \u0627\u0644\u0632\u0645\u0646\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
    const factor = v.unit === "milliseconds" ? 1 : v.unit === "seconds" ? 1e3 : 0;
    if (!factor) throw new Error("Choose seconds or milliseconds / \u0627\u062E\u062A\u0631 \u0627\u0644\u062B\u0648\u0627\u0646\u064A \u0623\u0648 \u0627\u0644\u0645\u064A\u0644\u064A \u062B\u0627\u0646\u064A\u0629");
    d = new Date(n * factor);
  } else {
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})(.*)$/);
    if (m && m[4] === "") {
      const [y, mo, day] = m.slice(1).map(Number), candidate = new Date(Date.UTC(y, mo - 1, day));
      if (candidate.getUTCFullYear() !== y || candidate.getUTCMonth() + 1 !== mo || candidate.getUTCDate() !== day) throw new Error("Invalid ISO calendar date / \u062A\u0627\u0631\u064A\u062E ISO \u062A\u0642\u0648\u064A\u0645\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
      d = candidate;
    } else d = new Date(s);
  }
  if (Number.isNaN(d.getTime())) throw new Error("Invalid date or timestamp / \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0623\u0648 \u0627\u0644\u0637\u0627\u0628\u0639 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  return out([R("Unix seconds", String(Math.floor(d.getTime() / 1e3)), "\u062B\u0648\u0627\u0646\u064A Unix"), R("Unix milliseconds", String(d.getTime()), "\u0645\u064A\u0644\u064A \u062B\u0627\u0646\u064A\u0629 Unix"), R("ISO 8601", d.toISOString(), "ISO 8601")]);
});
add("timezone-converter", [f("datetime", "Local date and time", "\u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0648\u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062D\u0644\u064A", "datetime-local"), select2("sourceZone", "Source time zone", "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0635\u062F\u0631", timeZoneOptions), select2("targetZone", "Target time zone", "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0648\u062C\u0647\u0629", timeZoneOptions)], { datetime: "2025-01-01T12:00", sourceZone: "UTC", targetZone: "Asia/Tokyo" }, (v) => {
  const sourceZone = req(v.sourceZone, "source zone"), targetZone = req(v.targetZone, "target zone"), utc = localDateTimeToUtc(req(v.datetime, "datetime"), sourceZone);
  try {
    const converted = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "long", timeZone: targetZone }).format(utc);
    return out([R("UTC instant", utc.toISOString(), "\u0644\u062D\u0638\u0629 UTC"), R("Converted local time", converted, "\u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062D\u0644\u064A \u0627\u0644\u0645\u062D\u0648\u0644")], P2("Converts a local source time to a target IANA zone. Ambiguous fall-back times use the earlier occurrence; nonexistent daylight-saving times are rejected.", "\u064A\u062D\u0648\u0651\u0644 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062D\u0644\u064A \u0645\u0646 \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0635\u062F\u0631 \u0625\u0644\u0649 \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0648\u062C\u0647\u0629. \u0639\u0646\u062F \u062A\u0643\u0631\u0627\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 \u0628\u0633\u0628\u0628 \u0627\u0644\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0635\u064A\u0641\u064A \u064A\u064F\u062E\u062A\u0627\u0631 \u0627\u0644\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0623\u0633\u0628\u0642\u061B \u0648\u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0623\u0648\u0642\u0627\u062A \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u063A\u064A\u0631 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629."));
  } catch (error) {
    if (error instanceof Error && error.message.includes("does not exist")) throw error;
    throw new Error("Invalid or unsupported IANA time zone / \u0645\u0646\u0637\u0642\u0629 IANA \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0623\u0648 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629");
  }
});
var additionalToolSpecs = specs;

// api/pdf-tools.ts
import {
  PDFDocument,
  StandardFonts,
  degrees,
  rgb
} from "pdf-lib";
var MAX_PDF_BYTES = 256 * 1024;
var MAX_PDF_OUTPUT_BYTES = 1024 * 1024;
var MAX_PDF_PAGES = 200;
var MIME_PDF = "application/pdf";
var PdfToolInputError = class extends Error {
  constructor() {
    super(...arguments);
    this.name = "PdfToolInputError";
  }
};
function fail(message) {
  throw new PdfToolInputError(message);
}
function asValues(values) {
  if (!values || typeof values !== "object" || Array.isArray(values)) fail("values must be an object.");
  return values;
}
function stringValue(values, key, required = false) {
  const value = values[key];
  if (value === void 0 || value === null || value === "") {
    if (required) fail(`${key} is required.`);
    return void 0;
  }
  if (typeof value !== "string") fail(`${key} must be a string.`);
  return value;
}
function numberValue(values, keys, fallback) {
  for (const key of keys) {
    if (values[key] !== void 0) {
      const value = values[key];
      if (typeof value !== "number" || !Number.isFinite(value)) fail(`${key} must be a finite number.`);
      return value;
    }
  }
  return fallback;
}
function integerValue(values, keys, fallback) {
  const value = numberValue(values, keys, fallback);
  if (value !== void 0 && (!Number.isInteger(value) || value < 1)) fail(`${keys[0]} must be a positive integer.`);
  return value;
}
function boundedInteger(values, keys, fallback, maximum, label) {
  const value = integerValue(values, keys, fallback);
  if (value > maximum) fail(`${label} must be no greater than ${maximum}.`);
  return value;
}
function decodeInput(values) {
  const encoded = stringValue(values, "file_base64", true);
  if (encoded.length > Math.ceil(MAX_PDF_BYTES / 3) * 4) fail("PDF input must be 256 KiB (262144 bytes) or smaller.");
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded) || encoded.length % 4 !== 0) {
    fail("file_base64 must be valid standard base64.");
  }
  let bytes;
  try {
    bytes = Buffer.from(encoded, "base64");
  } catch {
    fail("file_base64 must be valid standard base64.");
  }
  if (!bytes.length) fail("file_base64 must not be empty.");
  if (bytes.length > MAX_PDF_BYTES) fail("PDF input must be 256 KiB (262144 bytes) or smaller.");
  if (bytes.subarray(0, 5).toString("ascii") !== "%PDF-") fail("Input is not a PDF.");
  const inputName = stringValue(values, "file_name") ?? stringValue(values, "filename") ?? "document.pdf";
  return { bytes: new Uint8Array(bytes), inputName: inputName.replace(/[\\/]/g, "_") || "document.pdf" };
}
async function loadPdf(bytes) {
  try {
    const pdf = await PDFDocument.load(bytes, { throwOnInvalidObject: true, updateMetadata: false });
    if (pdf.isEncrypted) fail("Encrypted PDFs are not supported.");
    if (pdf.getPageCount() < 1) fail("PDF must contain at least one page.");
    if (pdf.getPageCount() > MAX_PDF_PAGES) fail(`PDF must contain ${MAX_PDF_PAGES} pages or fewer.`);
    return pdf;
  } catch (error) {
    if (error instanceof PdfToolInputError) throw error;
    const message = error instanceof Error ? error.message : "";
    if (/encrypt|password|encrypted/i.test(message)) fail("Encrypted PDFs are not supported.");
    fail("PDF is corrupted or could not be read.");
  }
}
function baseName(name) {
  const clean = name.replace(/\.pdf$/i, "");
  return clean || "document";
}
function outputName(inputName, suffix) {
  return `${baseName(inputName)}${suffix}.pdf`;
}
async function encodedPdf(pdf) {
  const bytes = await pdf.save({ useObjectStreams: false });
  if (bytes.byteLength > MAX_PDF_OUTPUT_BYTES) fail("Generated PDF must be 1 MiB (1048576 bytes) or smaller.");
  return Buffer.from(bytes).toString("base64");
}
async function oneFile(pdf, name) {
  return { files: [{ name, mime_type: MIME_PDF, base64: await encodedPdf(pdf) }] };
}
function pageNumbers(values, key = "pages") {
  const raw2 = values[key];
  if (!Array.isArray(raw2) || raw2.length === 0) fail(`${key} must be a non-empty array of 1-based page numbers.`);
  if (!raw2.every((n) => typeof n === "number" && Number.isInteger(n) && n >= 1)) fail(`${key} must contain positive integer page numbers (1-based).`);
  return raw2;
}
function validatePages(pages, count, allowDuplicates = false) {
  if (pages.some((n) => n > count)) fail(`Page number must be between 1 and ${count}.`);
  if (!allowDuplicates && new Set(pages).size !== pages.length) fail("Page numbers must not contain duplicates.");
  return pages.map((n) => n - 1);
}
async function copyDocument(source, indices) {
  const target = await PDFDocument.create();
  const pages = await target.copyPages(source, indices);
  pages.forEach((page) => target.addPage(page));
  return target;
}
function report(pdf, inputName) {
  return {
    name: inputName,
    page_count: pdf.getPageCount(),
    pages: pdf.getPages().map((page, index) => ({
      page: index + 1,
      // API page numbers are 1-based.
      width: page.getWidth(),
      height: page.getHeight(),
      rotation: page.getRotation().angle
    }))
  };
}
function cleanMetadata(pdf) {
  const info = pdf.context.trailerInfo.Info;
  if (info) pdf.context.delete(pdf.context.getObjectRef(info) ?? info);
  pdf.context.trailerInfo.Info = void 0;
  const metadataRef = pdf.catalog.get(pdf.context.obj("Metadata"));
  if (metadataRef) pdf.context.delete(pdf.context.getObjectRef(metadataRef) ?? metadataRef);
  pdf.catalog.delete(pdf.context.obj("Metadata"));
}
function parseColor(value) {
  if (value === void 0) return { r: 0, g: 0, b: 0 };
  if (typeof value !== "string" || !/^#[0-9a-f]{6}$/i.test(value)) fail("color must be a hexadecimal #RRGGBB string.");
  return { r: parseInt(value.slice(1, 3), 16) / 255, g: parseInt(value.slice(3, 5), 16) / 255, b: parseInt(value.slice(5, 7), 16) / 255 };
}
async function runPdfTool(toolId, input) {
  const values = asValues(input);
  const { bytes, inputName } = decodeInput(values);
  const pdf = await loadPdf(bytes);
  const count = pdf.getPageCount();
  switch (toolId) {
    case "pdf-page-report":
      return report(pdf, inputName);
    case "pdf-split-pages": {
      const perFile = integerValue(values, ["pages_per_file", "pagesPerFile", "chunk_size"]);
      if (!perFile) fail("pages_per_file must be a positive integer.");
      const files = [];
      for (let start = 0, part = 1; start < count; start += perFile, part++) {
        const out2 = await copyDocument(pdf, Array.from({ length: Math.min(perFile, count - start) }, (_, i) => start + i));
        files.push({ name: outputName(inputName, `-part-${part}`), mime_type: MIME_PDF, base64: await encodedPdf(out2) });
      }
      return { files };
    }
    case "pdf-extract-pages": {
      const indices = validatePages(pageNumbers(values), count);
      return oneFile(await copyDocument(pdf, indices), outputName(inputName, "-extracted"));
    }
    case "pdf-delete-pages": {
      const remove = new Set(validatePages(pageNumbers(values), count));
      if (remove.size >= count) fail("At least one page must remain.");
      const keep = Array.from({ length: count }, (_, i) => i).filter((i) => !remove.has(i));
      return oneFile(await copyDocument(pdf, keep), outputName(inputName, "-deleted"));
    }
    case "pdf-reorder-pages": {
      const indices = validatePages(pageNumbers(values), count);
      if (indices.length !== count || new Set(indices).size !== count) fail("pages must contain every page exactly once for reordering.");
      return oneFile(await copyDocument(pdf, indices), outputName(inputName, "-reordered"));
    }
    case "pdf-duplicate-pages": {
      const copies = boundedInteger(values, ["copies", "duplicate_count", "number_of_copies"], 2, 100, "copies");
      if (copies < 2) fail("copies must be at least 2.");
      const order = Array.from({ length: count }, (_, page) => page);
      const repeated = Array.from({ length: copies }, () => order).flat();
      return oneFile(await copyDocument(pdf, repeated), outputName(inputName, "-duplicated"));
    }
    case "pdf-add-blank-pages": {
      const amount = integerValue(values, ["count", "blank_pages", "number_of_pages"]);
      if (!amount || amount > 100) fail("count must be a positive integer no greater than 100.");
      const position = values.position ?? "end";
      if (position !== "start" && position !== "end") fail("position must be start or end.");
      const out2 = await PDFDocument.create();
      const existing = await out2.copyPages(pdf, Array.from({ length: count }, (_, i) => i));
      if (position === "start") for (let i = 0; i < amount; i++) out2.addPage();
      existing.forEach((page) => out2.addPage(page));
      if (position === "end") for (let i = 0; i < amount; i++) out2.addPage();
      return oneFile(out2, outputName(inputName, "-blank-pages"));
    }
    case "pdf-edit-metadata": {
      const allowed2 = ["title", "author", "subject", "creator", "producer", "language"];
      for (const key of allowed2) if (values[key] !== void 0 && typeof values[key] !== "string") fail(`${key} must be a string.`);
      if (values.keywords !== void 0 && (!Array.isArray(values.keywords) || !values.keywords.every((x) => typeof x === "string"))) fail("keywords must be an array of strings.");
      if (values.title !== void 0) pdf.setTitle(values.title);
      if (values.author !== void 0) pdf.setAuthor(values.author);
      if (values.subject !== void 0) pdf.setSubject(values.subject);
      if (values.creator !== void 0) pdf.setCreator(values.creator);
      if (values.producer !== void 0) pdf.setProducer(values.producer);
      if (values.language !== void 0) pdf.setLanguage(values.language);
      if (values.keywords !== void 0) pdf.setKeywords(values.keywords);
      return oneFile(pdf, outputName(inputName, "-metadata"));
    }
    case "pdf-clean-metadata":
      cleanMetadata(pdf);
      return oneFile(pdf, outputName(inputName, "-clean"));
    case "pdf-resave":
      return oneFile(pdf, outputName(inputName, "-resaved"));
    case "pdf-page-numbers": {
      const start = integerValue(values, ["start_at", "start_page_number"], 1);
      const format = stringValue(values, "format") ?? "{n}";
      if (!format.includes("{n}")) fail("format must contain {n}.");
      const size = numberValue(values, ["font_size", "size"], 12);
      if (size <= 0 || size > 200) fail("font_size must be greater than 0 and no greater than 200.");
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page, index) => {
        const text3 = format.replaceAll("{n}", String(start + index));
        page.drawText(text3, { x: numberValue(values, ["x"], 36), y: numberValue(values, ["y"], 24), size, font, color: rgb(0, 0, 0) });
      });
      return oneFile(pdf, outputName(inputName, "-numbered"));
    }
    case "pdf-bates-numbering": {
      const prefix = stringValue(values, "prefix") ?? "";
      if (prefix.length > 80) fail("prefix must be 80 characters or fewer.");
      const start = integerValue(values, ["start_at", "start_number"], 1);
      const digits = boundedInteger(values, ["digits", "minimum_digits"], 6, 20, "digits");
      const format = stringValue(values, "format") ?? "{prefix}{number}";
      if (!format.includes("{number}")) fail("format must contain {number}.");
      if (format.length > 200) fail("format must be 200 characters or fewer.");
      const size = numberValue(values, ["font_size", "size"], 10);
      if (size <= 0 || size > 200) fail("font_size must be greater than 0 and no greater than 200.");
      const position = String(values.position ?? "bottom-right");
      if (!["bottom-right", "bottom-left", "top-right", "top-left", "center"].includes(position)) fail("position is invalid.");
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page, index) => {
        const number2 = String(start + index).padStart(digits, "0");
        const text3 = format.replaceAll("{prefix}", prefix).replaceAll("{number}", number2);
        const width = page.getWidth();
        const height = page.getHeight();
        const textWidth = font.widthOfTextAtSize(text3, size);
        const margin = size + 14;
        const x = position === "center" ? (width - textWidth) / 2 : position.endsWith("left") ? margin : width - textWidth - margin;
        const y = position.startsWith("top") ? height - margin : margin - 4;
        page.drawText(text3, { x, y, size, font, color: rgb(0.25, 0.25, 0.25) });
      });
      return oneFile(pdf, outputName(inputName, "-bates-numbered"));
    }
    case "pdf-watermark": {
      const text3 = stringValue(values, "text", true);
      if (text3.length > 500) fail("text must be 500 characters or fewer.");
      const size = numberValue(values, ["font_size", "size"], 36);
      const opacity = numberValue(values, ["opacity"], 0.35);
      const angle = numberValue(values, ["rotation", "angle"], 45);
      if (size <= 0 || size > 300) fail("font_size must be greater than 0 and no greater than 300.");
      if (opacity < 0 || opacity > 1) fail("opacity must be between 0 and 1.");
      const color2 = parseColor(values.color);
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page) => {
        const width = page.getWidth();
        const height = page.getHeight();
        page.drawText(text3, { x: numberValue(values, ["x"], width / 4), y: numberValue(values, ["y"], height / 2), size, font, color: rgb(color2.r, color2.g, color2.b), opacity, rotate: degrees(angle) });
      });
      return oneFile(pdf, outputName(inputName, "-watermarked"));
    }
    default:
      fail(`Unsupported PDF tool: ${toolId}.`);
  }
}

// api/site-generators.ts
var escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
var escapeXml = (value) => escapeHtml(value).replace(/&#39;/g, "&apos;");
var asText = (values, ...keys) => {
  for (const key of keys) {
    const value = values[key];
    if (value !== void 0 && value !== null) return String(value);
  }
  return "";
};
var indent = (level) => "  ".repeat(level);
var file = (name, mime_type, content) => ({ file: { name, mime_type, content } });
function jsonToXml(source, rootName) {
  let value;
  try {
    value = JSON.parse(source);
  } catch {
    throw new Error("Invalid JSON.");
  }
  if (!/^[A-Za-z_][\w.-]*$/.test(rootName)) throw new Error("Root name must be a valid XML name.");
  const tagName = (key) => /^[A-Za-z_][\w.-]*$/.test(key) ? key : "item";
  const render = (key, item, level) => {
    const tag = tagName(key);
    if (item === null || typeof item !== "object") return `${indent(level)}<${tag}>${escapeXml(item === null ? "" : String(item))}</${tag}>`;
    if (Array.isArray(item)) {
      if (!item.length) return `${indent(level)}<${tag}/>`;
      return `${indent(level)}<${tag}>
${item.map((entry) => render("item", entry, level + 1)).join("\n")}
${indent(level)}</${tag}>`;
    }
    const entries = Object.entries(item);
    if (!entries.length) return `${indent(level)}<${tag}/>`;
    return `${indent(level)}<${tag}>
${entries.map(([child, entry]) => render(child, entry, level + 1)).join("\n")}
${indent(level)}</${tag}>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>
${render(rootName, value, 0)}
`;
}
function htmlFormatter(source) {
  const tokens = source.replace(/>\s*</g, "><").trim().match(/<!--[\s\S]*?-->|<![^>]*>|<[^>]+>|[^<]+/g) || [];
  const lines = [];
  let level = 0;
  const voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
  for (const token of tokens) {
    const value = token.trim();
    if (!value) continue;
    if (value.startsWith("</")) {
      level = Math.max(0, level - 1);
      lines.push(`${indent(level)}${value}`);
    } else if (value.startsWith("<")) {
      lines.push(`${indent(level)}${value}`);
      const opening = value.match(/^<([A-Za-z][\w:-]*)\b[^>]*>$/);
      if (opening && !value.endsWith("/>") && !voidTags.test(opening[1]) && !/^<(script|style)\b/i.test(value)) level += 1;
    } else lines.push(`${indent(level)}${value.replace(/\s+/g, " ")}`);
  }
  return `${lines.join("\n")}
`;
}
function cssMinifier(source) {
  let uncommented = "";
  let quote = "";
  for (let i = 0; i < source.length; i += 1) {
    const c = source[i];
    const next = source[i + 1];
    if (quote) {
      uncommented += c;
      if (c === "\\") uncommented += source[++i] || "";
      else if (c === quote) quote = "";
    } else if (c === '"' || c === "'") {
      quote = c;
      uncommented += c;
    } else if (c === "/" && next === "*") {
      i += 2;
      while (i < source.length && !(source[i] === "*" && source[i + 1] === "/")) i += 1;
      i += 1;
    } else uncommented += c;
  }
  let result = "";
  quote = "";
  let pendingSpace = false;
  const punctuation = "{}:;,()>";
  for (let i = 0; i < uncommented.length; i += 1) {
    const c = uncommented[i];
    if (quote) {
      result += c;
      if (c === "\\") result += uncommented[++i] || "";
      else if (c === quote) quote = "";
    } else if (c === '"' || c === "'") {
      if (pendingSpace && result && !punctuation.includes(result.at(-1))) result += " ";
      pendingSpace = false;
      quote = c;
      result += c;
    } else if (/\s/.test(c)) pendingSpace = true;
    else {
      if (pendingSpace && result && !punctuation.includes(result.at(-1)) && !punctuation.includes(c)) result += " ";
      pendingSpace = false;
      if (c === "}" && result.endsWith(";")) result = result.slice(0, -1);
      result += c;
    }
  }
  return result.trim();
}
function protectSql(source) {
  let prefix = "\0SQL_SEGMENT_";
  while (source.includes(prefix)) prefix = `_${prefix}`;
  const segments = [];
  let text3 = "";
  const protect = (start, end) => {
    const index = segments.push(source.slice(start, end)) - 1;
    text3 += `${prefix}${index}__`;
  };
  for (let i = 0; i < source.length; ) {
    const c = source[i];
    const closing = c === "[" ? "]" : c;
    if (c === "'" || c === '"' || c === "`" || c === "[") {
      const start = i++;
      while (i < source.length) {
        if (source[i] === "\\" && i + 1 < source.length) {
          i += 2;
          continue;
        }
        if (source[i] === closing) {
          if (source[i + 1] === closing) {
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        i += 1;
      }
      protect(start, i);
    } else if (source.startsWith("--", i)) {
      const start = i;
      const newline = source.indexOf("\n", i + 2);
      i = newline < 0 ? source.length : newline + 1;
      protect(start, i);
    } else if (source.startsWith("/*", i)) {
      const start = i;
      const end = source.indexOf("*/", i + 2);
      i = end < 0 ? source.length : end + 2;
      protect(start, i);
    } else {
      text3 += c;
      i += 1;
    }
  }
  const pattern = new RegExp(`${prefix}(\\d+)__`, "g");
  return { text: text3, restore: (value) => value.replace(pattern, (_token, index) => segments[Number(index)] ?? _token) };
}
function sqlFormatter(source) {
  const protectedSource = protectSql(source);
  let sql = protectedSource.text.replace(/\s+/g, " ").trim();
  if (!sql) return "";
  const keywords = ["SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "UNION", "VALUES", "SET", "RETURNING", "JOIN", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "OUTER JOIN", "CROSS JOIN", "ON", "AND", "OR"];
  for (const keyword of keywords) sql = sql.replace(new RegExp(`\\s*\\b${keyword.replace(" ", "\\s+")}\\b\\s*`, "gi"), ` ${keyword} `);
  sql = sql.replace(/\s*,\s*/g, ", ");
  const lines = sql.split(/\s+(?=(?:SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET|UNION|VALUES|SET|RETURNING|JOIN|LEFT JOIN|RIGHT JOIN|INNER JOIN|OUTER JOIN|CROSS JOIN)\b)/i);
  return protectedSource.restore(`${lines.map((line, i) => `${i ? "  " : ""}${line.trim()}`).join("\n")}${sql.trimEnd().endsWith(";") ? "\n" : ";\n"}`);
}
var CODE128B = ["11011001100", "11001101100", "11001100110", "10010011000", "10010001100", "10001001100", "10011001000", "10011000100", "10001100100", "11001001000", "11001000100", "11000100100", "10110011100", "10011011100", "10011001110", "10111001100", "10011101100", "10011100110", "11001110010", "11001011100", "11001001110", "11011100100", "11001110100", "11101101110", "11101001100", "11100101100", "11100100110", "11101100100", "11100110100", "11100110010", "11011011000", "11011000110", "11000110110", "10100011000", "10001011000", "10001000110", "10110001000", "10001101000", "10001100010", "11010001000", "11000101000", "11000100010", "10110111000", "10110001110", "10001101110", "10111011000", "10111000110", "10001110110", "11101110110", "11010001110", "11000101110", "11011101000", "11011100010", "11011101110", "11101011000", "11101000110", "11100010110", "11101101000", "11101100010", "11100011010", "11101111010", "11001000010", "11110001010", "10100110000", "10100001100", "10010110000", "10010000110", "10000101100", "10000100110", "10110010000", "10110000100", "10011010000", "10011000010", "10000110100", "10000110010", "11000010010", "11001010000", "11110111010", "11000010100", "10001111010", "10100111100", "10010111100", "10010011110", "10111100100", "10011110100", "10011110010", "11110100100", "11110010100", "11110010010", "11011011110", "11011110110", "11110110110", "10101111000", "10100011110", "10001011110", "10111101000", "10111100010", "11110101000", "11110100010", "10111011110", "10111101110", "11101011110", "11110101110", "11010000100", "11010010000", "11010011100", "1100011101011"];
function barcodeSvg(value) {
  if (!value || [...value].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) > 127)) throw new Error("Code 128B accepts printable ASCII only.");
  const codes = [104, ...[...value].map((char) => char.charCodeAt(0) - 32)];
  codes.push(codes.reduce((sum, code, index) => sum + code * (index || 1), 0) % 103, 106);
  const pattern = codes.map((code) => CODE128B[code] || "").join("");
  if (!pattern) throw new Error("Could not encode barcode.");
  const moduleWidth = 2;
  const quiet = 20;
  const width = pattern.length * moduleWidth + quiet * 2;
  let x = quiet;
  const bars = [];
  for (const bit of pattern) {
    if (bit === "1") bars.push(`<rect x="${x}" y="0" width="${moduleWidth}" height="80"/>`);
    x += moduleWidth;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(value)}" width="${width}" height="112" viewBox="0 0 ${width} 112"><rect width="100%" height="100%" fill="white"/><g fill="black">${bars.join("")}</g><text x="${width / 2}" y="102" text-anchor="middle" font-family="Arial,sans-serif" font-size="16">${escapeXml(value)}</text></svg>`;
}
async function qrSvg(value) {
  if (!value.trim()) throw new Error("QR code text cannot be empty.");
  const module = await import("qrcode");
  return module.toString(value, { type: "svg", errorCorrectionLevel: "M", margin: 2, width: 320 });
}
function parseItems(values) {
  const raw2 = asText(values, "items", "lineItems") || "[]";
  try {
    const parsed = JSON.parse(raw2);
    if (!Array.isArray(parsed)) throw new Error();
    return parsed.slice(0, 100).map((item) => ({ description: String(item?.description ?? item?.name ?? ""), quantity: Number(item?.quantity ?? 1) || 0, price: Number(item?.price ?? item?.unitPrice ?? 0) || 0 }));
  } catch {
    throw new Error("Line items must be a JSON array.");
  }
}
function invoiceHtml(values) {
  const items = parseItems(values);
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const tax = subtotal * ((Number(asText(values, "tax") || 0) || 0) / 100);
  const total = subtotal + tax;
  const currency = escapeHtml(asText(values, "currency") || "$");
  const money = (n) => `${currency}${n.toFixed(2)}`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>Invoice</title><style>body{font:16px Arial;margin:40px;color:#172033}h1{color:#2563eb}table{border-collapse:collapse;width:100%;margin-top:24px}th,td{border-bottom:1px solid #ddd;padding:10px;text-align:left}.total{text-align:right;font-size:20px;font-weight:bold}@media print{button{display:none}}</style></head><body><button onclick="print()">Print</button><h1>Invoice</h1><p><strong>From:</strong> ${escapeHtml(asText(values, "from"))}<br><strong>To:</strong> ${escapeHtml(asText(values, "to"))}<br><strong>Invoice #:</strong> ${escapeHtml(asText(values, "invoiceNumber", "number"))}<br><strong>Date:</strong> ${escapeHtml(asText(values, "date") || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))}</p><table><thead><tr><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>${items.map((item) => `<tr><td>${escapeHtml(item.description)}</td><td>${item.quantity}</td><td>${money(item.price)}</td><td>${money(item.quantity * item.price)}</td></tr>`).join("")}</tbody></table><p class="total">Subtotal: ${money(subtotal)}<br>Tax: ${money(tax)}<br>Total: ${money(total)}</p><p>${escapeHtml(asText(values, "notes"))}</p></body></html>`;
}
function resumeHtml(values) {
  const list2 = (key) => asText(values, key).split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => `<li>${escapeHtml(line)}</li>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(asText(values, "name") || "Resume")}</title><style>body{font:15px Arial;max-width:820px;margin:40px auto;color:#172033;line-height:1.5}h1{margin-bottom:0;color:#1d4ed8}h2{border-bottom:2px solid #dbeafe;padding-bottom:4px;color:#1e40af}ul{padding-left:22px}@media print{body{margin:20px}}</style></head><body><button onclick="print()">Print</button><h1>${escapeHtml(asText(values, "name"))}</h1><p>${escapeHtml(asText(values, "title"))}<br>${escapeHtml(asText(values, "email"))} ${escapeHtml(asText(values, "phone"))} ${escapeHtml(asText(values, "location"))}</p><p>${escapeHtml(asText(values, "summary"))}</p><h2>Experience</h2><ul>${list2("experience")}</ul><h2>Education</h2><ul>${list2("education")}</ul><h2>Skills</h2><ul>${list2("skills")}</ul></body></html>`;
}
async function runSiteGenerator(toolId, values) {
  if (!values || typeof values !== "object" || Array.isArray(values)) throw new Error("Generator values must be an object.");
  switch (toolId) {
    case "json-to-xml":
      return file("converted.xml", "application/xml;charset=utf-8", jsonToXml(asText(values, "text", "input", "code"), asText(values, "root") || "root"));
    case "html-formatter":
      return file("formatted.html", "text/html;charset=utf-8", htmlFormatter(asText(values, "text", "input", "code")));
    case "css-minifier":
      return file("minified.css", "text/css;charset=utf-8", cssMinifier(asText(values, "text", "input", "code")));
    case "sql-formatter":
      return file("formatted.sql", "text/plain;charset=utf-8", sqlFormatter(asText(values, "text", "input", "code")));
    case "qr-code-generator":
      return file("qrcode.svg", "image/svg+xml", await qrSvg(asText(values, "text", "value")));
    case "barcode-generator":
      return file("barcode.svg", "image/svg+xml", barcodeSvg(asText(values, "text", "value")));
    case "invoice-generator":
      return file("invoice.html", "text/html;charset=utf-8", invoiceHtml(values));
    case "resume-generator":
      return file("resume.html", "text/html;charset=utf-8", resumeHtml(values));
    default:
      throw new Error(`Unsupported site generator: ${toolId}`);
  }
}

// api/public-api.ts
var MAX_BODY_BYTES = 512 * 1024;
var RATE_LIMIT_WINDOW_MS = 6e4;
var RATE_LIMIT_MAX = 60;
var buckets = /* @__PURE__ */ new Map();
var textInput = z.object({
  text: z.string().max(5e4)
}).strict();
var jsonInput = z.object({
  value: z.unknown()
}).strict();
var coreCapabilities = [
  { id: "json.format", method: "POST", path: "/api/v1/tools/json.format", description: "Validate and pretty-print a JSON value.", input: { value: "unknown JSON value" }, output: { valid: "boolean", json: "string when valid" }, execution: "deterministic", model_required: false },
  { id: "json.validate", method: "POST", path: "/api/v1/tools/json.validate", description: "Validate a JSON string without executing it.", input: { text: "string" }, output: { valid: "boolean", error: "safe validation message when invalid" }, execution: "deterministic", model_required: false },
  { id: "text.stats", method: "POST", path: "/api/v1/tools/text.stats", description: "Count characters, words, lines, and UTF-8 bytes.", input: { text: "string" }, output: { characters: "number", words: "number", lines: "number", utf8_bytes: "number" }, execution: "deterministic", model_required: false },
  { id: "text.slugify", method: "POST", path: "/api/v1/tools/text.slugify", description: "Create a URL-safe slug from Unicode text.", input: { text: "string" }, output: { slug: "string" }, execution: "deterministic", model_required: false },
  { id: "crypto.sha256", method: "POST", path: "/api/v1/tools/crypto.sha256", description: "Return a SHA-256 digest of text.", input: { text: "string" }, output: { algorithm: "sha256", digest: "hex string" }, execution: "deterministic", model_required: false },
  { id: "id.uuid", method: "POST", path: "/api/v1/tools/id.uuid", description: "Generate cryptographically random UUID v4 identifiers.", input: {}, output: { uuid: "string" }, execution: "deterministic", model_required: false }
];
var clientToolCapabilities = Object.entries(additionalToolSpecs).map(([toolId, spec]) => ({
  id: toolId,
  method: "POST",
  path: `/api/v1/tools/${toolId}`,
  description: `Run the existing deterministic BMO Tools operation ${toolId}; this does not call an AI model.`,
  input: { values: "object keyed by the fields below; values may be strings, numbers, booleans, arrays, or objects" },
  fields: spec.fields.map((field) => ({
    key: field.key,
    type: field.type,
    label: field.label,
    ...field.defaultValue === void 0 ? {} : { default: field.defaultValue },
    ...field.min === void 0 ? {} : { min: field.min },
    ...field.max === void 0 ? {} : { max: field.max },
    ...field.options === void 0 ? {} : { options: field.options }
  })),
  output: { rows: "array of { label: { en, ar }, value, block? }", tool_note: "optional bilingual tool-specific note" },
  execution: "deterministic",
  model_required: false
}));
var siteToolCapabilities = [
  { id: "json-to-xml", method: "POST", path: "/api/v1/tools/json-to-xml", description: "Convert JSON text to escaped XML.", input: { values: { text: "JSON string", root: "optional XML root name" } }, output: { file: { name: "string", mime_type: "application/xml", content: "text" } }, execution: "server", model_required: false },
  { id: "html-formatter", method: "POST", path: "/api/v1/tools/html-formatter", description: "Format HTML text without executing it.", input: { values: { text: "HTML string" } }, output: { file: { name: "formatted.html", content: "text" } }, execution: "server", model_required: false },
  { id: "css-minifier", method: "POST", path: "/api/v1/tools/css-minifier", description: "Minify CSS text.", input: { values: { text: "CSS string" } }, output: { file: { name: "minified.css", content: "text" } }, execution: "server", model_required: false },
  { id: "sql-formatter", method: "POST", path: "/api/v1/tools/sql-formatter", description: "Format SQL text; this is not a SQL parser or database connection.", input: { values: { text: "SQL string" } }, output: { file: { name: "formatted.sql", content: "text" } }, execution: "server", model_required: false },
  { id: "qr-code-generator", method: "POST", path: "/api/v1/tools/qr-code-generator", description: "Generate an SVG QR code from text or a URL.", input: { values: { text: "non-empty text or URL" } }, output: { file: { name: "qrcode.svg", content: "SVG text" } }, execution: "server", model_required: false },
  { id: "barcode-generator", method: "POST", path: "/api/v1/tools/barcode-generator", description: "Generate a Code 128B SVG barcode for printable ASCII.", input: { values: { text: "printable ASCII string" } }, output: { file: { name: "barcode.svg", content: "SVG text" } }, execution: "server", model_required: false },
  { id: "invoice-generator", method: "POST", path: "/api/v1/tools/invoice-generator", description: "Generate an HTML invoice template from supplied fields.", input: { values: { from: "business name", to: "bill-to", invoiceNumber: "invoice number", date: "optional date", currency: "currency symbol or code", tax: "percentage", items: "JSON array of line items", notes: "optional notes" } }, output: { file: { name: "invoice.html", content: "HTML text" } }, execution: "server", model_required: false },
  { id: "resume-generator", method: "POST", path: "/api/v1/tools/resume-generator", description: "Generate an HTML r\xE9sum\xE9 template from supplied fields.", input: { values: { name: "string", title: "string", email: "string", phone: "string", location: "string", summary: "string", experience: "one item per line", education: "one item per line", skills: "one item per line" } }, output: { file: { name: "resume.html", content: "HTML text" } }, execution: "server", model_required: false }
];
var pdfToolDefinitions = [
  { id: "pdf-page-report", fields: "file_base64, optional file_name" },
  { id: "pdf-split-pages", fields: "file_base64, optional file_name, pages_per_file" },
  { id: "pdf-extract-pages", fields: "file_base64, optional file_name, pages (1-based array)" },
  { id: "pdf-delete-pages", fields: "file_base64, optional file_name, pages (1-based array)" },
  { id: "pdf-reorder-pages", fields: "file_base64, optional file_name, pages (complete 1-based order)" },
  { id: "pdf-duplicate-pages", fields: "file_base64, optional file_name, copies (2-100)" },
  { id: "pdf-add-blank-pages", fields: "file_base64, optional file_name, count, optional position=start|end" },
  { id: "pdf-edit-metadata", fields: "file_base64, optional file_name, metadata fields" },
  { id: "pdf-clean-metadata", fields: "file_base64, optional file_name" },
  { id: "pdf-resave", fields: "file_base64, optional file_name" },
  { id: "pdf-page-numbers", fields: "file_base64, optional file_name, optional start_at, format, font_size, x, y" },
  { id: "pdf-bates-numbering", fields: "file_base64, optional file_name, prefix, start_at, digits, format, font_size, position" },
  { id: "pdf-watermark", fields: "file_base64, optional file_name, text, font_size, opacity, rotation, color, x, y" }
].map((tool) => ({
  ...tool,
  method: "POST",
  path: `/api/v1/tools/${tool.id}`,
  description: `${tool.id} operates on a small inline PDF using pdf-lib; encrypted files are not supported.`,
  input: { values: `${tool.fields}; PDF base64 must be no larger than ${MAX_PDF_BYTES} raw bytes` },
  output: tool.id === "pdf-page-report" ? { page_count: "number", pages: "page dimensions and rotation" } : { files: "array of { name, mime_type, base64 }" },
  execution: "server",
  model_required: false
}));
var currencyCapability = {
  id: "currency-converter",
  method: "POST",
  path: "/api/v1/tools/currency-converter",
  description: "Convert a currency amount using the same public Frankfurter reference-rate service used by the website.",
  input: { amount: "number or numeric string, 0 to 1e15", from: "three-letter ISO currency code", to: "three-letter ISO currency code" },
  output: { converted: "number", rate: "number", rate_date: "date", source: "Frankfurter reference rates" },
  execution: "external_rate_api",
  model_required: false
};
var capabilities = [...coreCapabilities, ...clientToolCapabilities, ...siteToolCapabilities, ...pdfToolDefinitions, currencyCapability];
var siteToolIds = new Set(siteToolCapabilities.map((tool) => tool.id));
var pdfToolIds = new Set(pdfToolDefinitions.map((tool) => tool.id));
function requestId(req2) {
  const supplied = req2.headers["x-request-id"];
  return typeof supplied === "string" && /^[A-Za-z0-9._-]{1,80}$/.test(supplied) ? supplied : randomUUID();
}
function respondError(res, status, code, message, id) {
  return res.status(status).json({ error: { code, message, request_id: id } });
}
function clientKey(req2) {
  const forwarded = req2.headers["x-forwarded-for"];
  return (typeof forwarded === "string" ? forwarded.split(",")[0] : req2.socket?.remoteAddress) || "unknown";
}
function allowed(req2) {
  const now = Date.now();
  const key = clientKey(req2);
  const current = buckets.get(key);
  if (!current || now - current.startedAt >= RATE_LIMIT_WINDOW_MS) {
    buckets.set(key, { startedAt: now, count: 1 });
    if (buckets.size > 1e4) buckets.clear();
    return true;
  }
  current.count += 1;
  return current.count <= RATE_LIMIT_MAX;
}
function bodyBytes(req2) {
  const length = req2.headers["content-length"];
  const declared = typeof length === "string" && /^\d+$/.test(length) ? Number(length) : 0;
  let measured = 0;
  try {
    if (typeof req2.body === "string") measured = Buffer.byteLength(req2.body, "utf8");
    else if (Buffer.isBuffer(req2.body)) measured = req2.body.byteLength;
    else if (req2.body !== void 0 && req2.body !== null) measured = Buffer.byteLength(JSON.stringify(req2.body), "utf8");
  } catch {
    measured = declared;
  }
  return Math.max(declared, measured);
}
function bodyObject(req2) {
  if (typeof req2.body === "string") return JSON.parse(req2.body);
  return req2.body ?? {};
}
function safeJsonString(value) {
  return JSON.stringify(value, null, 2);
}
var ToolInputError = class extends Error {
};
var ToolServiceError = class extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
};
var clientValuesInput = z.object({ values: z.record(z.unknown()) }).strict();
var LOCAL_NOTE_EN = "Processed locally in the browser; no data is uploaded.";
var LOCAL_NOTE_AR = "\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0644\u0627 \u064A\u062A\u0645 \u0631\u0641\u0639 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A.";
var SERVER_PRIVACY_NOTE = {
  en: "Request values are sent to the API server for processing. The handler does not persist request bodies; avoid sending secrets.",
  ar: "\u062A\u064F\u0631\u0633\u0644 \u0642\u064A\u0645 \u0627\u0644\u0637\u0644\u0628 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645 API \u0644\u0645\u0639\u0627\u0644\u062C\u062A\u0647\u0627. \u0644\u0627 \u064A\u062D\u0641\u0638 \u0645\u0639\u0627\u0644\u062C API \u0623\u062C\u0633\u0627\u0645 \u0627\u0644\u0637\u0644\u0628\u0627\u062A\u061B \u062A\u062C\u0646\u0628 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0623\u0633\u0631\u0627\u0631."
};
function normalizeSiteValues(input) {
  const values = {};
  for (const [key, value] of Object.entries(input)) {
    let normalized;
    if (value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean") normalized = value;
    else if (Array.isArray(value) || value && typeof value === "object") normalized = JSON.stringify(value);
    else throw new ToolInputError(`Field ${key} has an unsupported value type.`);
    if (typeof normalized === "string" && normalized.length > 5e4) throw new ToolInputError(`Field ${key} exceeds the 50,000-character limit.`);
    values[key] = normalized;
  }
  return values;
}
async function runSiteTool(toolId, input) {
  const parsed = clientValuesInput.parse(input);
  try {
    const result = await runSiteGenerator(toolId, normalizeSiteValues(parsed.values));
    return { ...typeof result === "string" ? { text: result } : result, execution: "server", model_required: false, privacy_note: SERVER_PRIVACY_NOTE };
  } catch (error) {
    if (/ERR_MODULE_NOT_FOUND|Cannot find package|node_modules|\n\s*at\s/i.test(error instanceof Error ? error.message : "")) throw error;
    throw new ToolInputError(error instanceof Error ? error.message : "Input could not be processed.");
  }
}
async function runPdfApiTool(toolId, input) {
  const parsed = clientValuesInput.parse(input);
  try {
    const result = await runPdfTool(toolId, parsed.values);
    return { ...result, execution: "server", model_required: false, privacy_note: SERVER_PRIVACY_NOTE };
  } catch (error) {
    if (error instanceof PdfToolInputError) throw new ToolInputError(error.message);
    throw error;
  }
}
function formatMoney(amount, currency, locale) {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 4 }).format(amount);
  } catch {
    return `${amount.toLocaleString(locale, { maximumFractionDigits: 4 })} ${currency}`;
  }
}
async function runCurrencyTool(input) {
  const parsed = z.object({ amount: z.union([z.number(), z.string().max(64)]), from: z.string().max(3), to: z.string().max(3) }).strict().parse(input);
  const amount = Number(parsed.amount);
  const from = parsed.from.trim().toUpperCase();
  const to = parsed.to.trim().toUpperCase();
  if (!Number.isFinite(amount) || amount < 0 || amount > 1e15) throw new ToolInputError("amount must be a number from 0 to 1e15.");
  if (!/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to)) throw new ToolInputError("Currency codes must contain three letters.");
  let rate = 1;
  let rateDate = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  if (from !== to) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12e3);
    try {
      const response = await fetch(`https://api.frankfurter.dev/v2/rate/${encodeURIComponent(from.toLowerCase())}/${encodeURIComponent(to.toLowerCase())}`, {
        headers: { Accept: "application/json" },
        signal: controller.signal
      });
      if (response.status === 422) throw new ToolInputError("Currency code is not supported by the reference-rate source.");
      if (!response.ok) throw new ToolServiceError(502, "rate_source_error", "Currency reference rates are temporarily unavailable.");
      const payload = await response.json();
      const parsedRate = Number(payload.rate);
      if (!Number.isFinite(parsedRate) || parsedRate <= 0) throw new ToolServiceError(502, "rate_source_error", "Currency reference source returned an invalid rate.");
      rate = parsedRate;
      if (typeof payload.date === "string") rateDate = payload.date;
    } catch (error) {
      if (error instanceof ToolInputError || error instanceof ToolServiceError) throw error;
      if (error instanceof Error && error.name === "AbortError") throw new ToolServiceError(504, "rate_source_timeout", "Currency reference-rate lookup timed out.");
      throw new ToolServiceError(502, "rate_source_error", "Currency reference rates are temporarily unavailable.");
    } finally {
      clearTimeout(timeout);
    }
  }
  const converted = amount * rate;
  if (!Number.isFinite(converted)) throw new ToolInputError("Converted amount is outside the supported numeric range.");
  return {
    amount,
    from,
    to,
    rate,
    rate_date: rateDate,
    converted,
    summary_en: `${formatMoney(amount, from, "en-US")} = ${formatMoney(converted, to, "en-US")}`,
    summary_ar: `${formatMoney(amount, from, "ar-EG")} = ${formatMoney(converted, to, "ar-EG")}`,
    source: "Frankfurter public reference rates (https://frankfurter.dev)",
    execution: "external_rate_api",
    model_required: false,
    privacy_note: {
      en: "The amount is processed by this API server. Only the source and target currency codes are sent to the Frankfurter rate service; the amount is not forwarded. The handler does not persist request bodies.",
      ar: "\u064A\u0639\u0627\u0644\u062C \u062E\u0627\u062F\u0645 API \u0627\u0644\u0645\u0628\u0644\u063A. \u064A\u064F\u0631\u0633\u0644 \u0631\u0645\u0632\u0627 \u0627\u0644\u0639\u0645\u0644\u062A\u064A\u0646 \u0641\u0642\u0637 \u0625\u0644\u0649 \u062E\u062F\u0645\u0629 \u0623\u0633\u0639\u0627\u0631 Frankfurter\u060C \u0648\u0644\u0627 \u064A\u064F\u0631\u0633\u0644 \u0627\u0644\u0645\u0628\u0644\u063A \u0625\u0644\u064A\u0647\u0627. \u0644\u0627 \u064A\u062D\u0641\u0638 \u0627\u0644\u0645\u0639\u0627\u0644\u062C \u0623\u062C\u0633\u0627\u0645 \u0627\u0644\u0637\u0644\u0628\u0627\u062A."
    }
  };
}
async function runClientTool(toolId, input) {
  const spec = additionalToolSpecs[toolId];
  if (!spec) throw new Error("UNKNOWN_TOOL");
  const parsed = clientValuesInput.parse(input);
  const fields = new Map(spec.fields.map((field) => [field.key, field]));
  const values = {};
  for (const [key, value] of Object.entries(parsed.values)) {
    if (!fields.has(key)) throw new ToolInputError(`Unknown input field: ${key}.`);
    const normalized = typeof value === "string" ? value : value === null ? "" : JSON.stringify(value);
    if (normalized.length > 5e4) throw new ToolInputError(`Field ${key} exceeds the 50,000-character limit.`);
    values[key] = normalized;
  }
  for (const field of spec.fields) {
    if (values[field.key] === void 0 && field.defaultValue !== void 0) values[field.key] = field.defaultValue;
  }
  let result;
  try {
    result = await spec.run(values, "en");
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/ERR_MODULE_NOT_FOUND|Cannot find package|node_modules|\n\s*at\s/i.test(message)) throw error;
    throw new ToolInputError(message || "Input could not be processed.");
  }
  const resultNote = result.note && result.note.en !== LOCAL_NOTE_EN && result.note.ar !== LOCAL_NOTE_AR ? result.note : void 0;
  return {
    rows: result.rows,
    ...resultNote ? { tool_note: resultNote } : {},
    execution: "server",
    privacy_note: {
      en: "Request values are sent to the API server for processing. The handler does not persist request bodies; avoid sending secrets.",
      ar: "\u062A\u064F\u0631\u0633\u0644 \u0642\u064A\u0645 \u0627\u0644\u0637\u0644\u0628 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645 API \u0644\u0645\u0639\u0627\u0644\u062C\u062A\u0647\u0627. \u0644\u0627 \u064A\u062D\u0641\u0638 \u0645\u0639\u0627\u0644\u062C API \u0623\u062C\u0633\u0627\u0645 \u0627\u0644\u0637\u0644\u0628\u0627\u062A\u061B \u062A\u062C\u0646\u0628 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0623\u0633\u0631\u0627\u0631."
    }
  };
}
async function runTool(tool, input) {
  switch (tool) {
    case "json.format": {
      const parsed = jsonInput.parse(input);
      return { valid: true, json: safeJsonString(parsed.value) };
    }
    case "json.validate": {
      const parsed = textInput.parse(input);
      try {
        JSON.parse(parsed.text);
        return { valid: true };
      } catch {
        return { valid: false, error: "Input is not valid JSON." };
      }
    }
    case "text.stats": {
      const { text: text3 } = textInput.parse(input);
      const words = text3.trim() ? text3.trim().split(/\s+/u).length : 0;
      return { characters: [...text3].length, words, lines: text3 ? text3.split(/\r\n|\r|\n/u).length : 0, utf8_bytes: Buffer.byteLength(text3, "utf8") };
    }
    case "text.slugify": {
      const { text: text3 } = textInput.parse(input);
      const slug = text3.normalize("NFKD").replace(/[\u0300-\u036f]/gu, "").toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/gu, "");
      return { slug };
    }
    case "crypto.sha256": {
      const { text: text3 } = textInput.parse(input);
      return { algorithm: "sha256", digest: createHash("sha256").update(text3, "utf8").digest("hex") };
    }
    case "id.uuid":
      z.object({}).strict().parse(input);
      return { uuid: randomUUID() };
    case "currency-converter":
      return runCurrencyTool(input);
    default:
      if (siteToolIds.has(tool)) return runSiteTool(tool, input);
      if (pdfToolIds.has(tool)) return runPdfApiTool(tool, input);
      return runClientTool(tool, input);
  }
}
async function publicApi(req2, res) {
  const id = requestId(req2);
  res.setHeader("X-Request-Id", id);
  res.setHeader("Cache-Control", "no-store");
  if (req2.method === "OPTIONS") return res.status(204).end();
  if (!allowed(req2)) return respondError(res, 429, "rate_limited", "Too many requests. Try again later.", id);
  if (bodyBytes(req2) > MAX_BODY_BYTES) return respondError(res, 413, "payload_too_large", "Request body must be 512 KiB or smaller.", id);
  const url = new URL(req2.url || "/", `https://${req2.headers.host || "localhost"}`);
  if (url.pathname === "/api/v1" || url.pathname === "/api/v1/" || url.pathname === "/api/v1/capabilities") {
    if (req2.method !== "GET") return respondError(res, 405, "method_not_allowed", "Use GET for this resource.", id);
    return res.status(200).json({ api_version: "v1", service: "BMO Tools API", capabilities, limits: { max_body_bytes: MAX_BODY_BYTES, max_inline_pdf_bytes: MAX_PDF_BYTES, requests_per_minute: RATE_LIMIT_MAX }, authentication: "none for currently implemented routes" });
  }
  const match = url.pathname.match(/^\/api\/v1\/tools\/([a-z0-9.-]+)$/);
  if (!match) return respondError(res, 404, "not_found", "API endpoint not found.", id);
  if (req2.method !== "POST") return respondError(res, 405, "method_not_allowed", "Use POST for tools.", id);
  try {
    const result = await runTool(match[1], bodyObject(req2));
    return res.status(200).json({ data: result, request_id: id });
  } catch (error) {
    if (error instanceof z.ZodError) return respondError(res, 400, "invalid_input", "Input does not match this tool's schema.", id);
    if (error instanceof ToolInputError) return respondError(res, 400, "invalid_input", error.message, id);
    if (error instanceof ToolServiceError) return respondError(res, error.status, error.code, error.message, id);
    if (error instanceof SyntaxError) return respondError(res, 400, "invalid_json", "Request body must be valid JSON.", id);
    if (error instanceof Error && error.message === "UNKNOWN_TOOL") return respondError(res, 404, "unsupported_tool", "Tool is not available.", id);
    return respondError(res, 500, "internal_error", "The tool could not complete the request.", id);
  }
}

// scripts/api-handler.ts
var legacyToolIds = [
  "age-calculator",
  "date-converter",
  "bmi-calculator",
  "percentage-calculator",
  "random-generator",
  "countdown-timer",
  "date-difference",
  "tax-calculator",
  "sqrt-calculator",
  "gpa-calculator",
  "unit-converter",
  "password-generator",
  "text-encoder",
  "color-palette",
  "discount-calculator",
  "tip-calculator",
  "loan-calculator",
  "compound-interest",
  "salary-calculator",
  "text-counter",
  "case-converter",
  "average-calculator",
  "date-calculator",
  "percentage-change",
  "pdf-toolkit",
  "prompt-template-builder",
  "system-prompt-builder",
  "prompt-variable-checker",
  "prompt-diff",
  "prompt-linter",
  "prompt-token-estimator",
  "context-window-planner",
  "llm-cost-estimator",
  "chat-payload-builder",
  "tool-schema-builder",
  "tool-call-payload-builder",
  "json-schema-validator",
  "json-schema-generator",
  "jsonl-dataset-validator",
  "fine-tune-jsonl-builder",
  "rag-chunking-tool",
  "embedding-similarity",
  "transcript-to-chat-json",
  "batch-prompt-splitter",
  "retrieval-context-builder",
  "eval-dataset-builder",
  "eval-rubric-builder",
  "agent-workflow-builder",
  "mcp-config-builder",
  "openapi-endpoint-explorer",
  "api-request-builder",
  "response-json-extractor",
  "secret-redactor",
  "model-output-comparator",
  "tool-schema-validator",
  "prompt-dataset-cleaner",
  "agent-task-decomposer",
  "json-schema-to-typescript",
  "chat-payload-converter",
  "embedding-vector-inspector",
  "json-formatter",
  "json-to-csv",
  "csv-to-json",
  "url-encoder-decoder",
  "html-escape-unescape",
  "markdown-table-maker",
  "slug-generator",
  "sort-lines",
  "dedupe-lines",
  "whitespace-cleaner",
  "find-replace",
  "email-extractor",
  "url-extractor",
  "regex-tester",
  "word-frequency",
  "unicode-inspector",
  "character-frequency",
  "lorem-ipsum-generator",
  "uuid-generator",
  "sha256-hash",
  "jwt-decoder",
  "env-file-validator",
  "api-response-flattener",
  "xml-formatter",
  "cron-expression-explainer",
  "unit-price-comparator",
  "business-days-calculator",
  "unix-timestamp-converter",
  "timezone-converter",
  "image-resizer",
  "image-compressor",
  "image-format-converter",
  "image-color-sampler",
  "image-palette-extractor",
  "favicon-maker",
  "image-metadata-cleaner",
  "image-data-url-builder",
  "pomodoro-timer",
  "stopwatch",
  "typing-speed-test"
];
async function handler(req2, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization, X-Request-Id");
  const { pathname } = new URL(req2.url || "/", `https://${req2.headers.host || "localhost"}`);
  if (pathname.startsWith("/api/v1")) return publicApi(req2, res);
  if (req2.method === "OPTIONS") return res.status(200).end();
  if (pathname === "/api/health") {
    return res.status(200).json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString(), service: "BMO Tools API", api_version: "v1" });
  }
  if (pathname === "/robots.txt" || pathname === "/robots" || pathname === "/api/robots") {
    const robotsTxt = `User-agent: *
Allow: /

# Crawl-delay for polite crawling
Crawl-delay: 1

# Block access to API endpoints and admin routes
Disallow: /api/
Disallow: /_next/
Disallow: /admin/

# Allow all tool routes
Allow: /tools/

# Sitemap location
Sitemap: https://${req2.headers.host || "tools.iammo.dev"}/sitemap.xml

# Host specification
Host: https://${req2.headers.host || "tools.iammo.dev"}`;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.status(200).send(robotsTxt);
  }
  if (pathname === "/sitemap.xml" || pathname === "/sitemap" || pathname === "/api/sitemap") {
    const baseUrl = "https://tools.iammo.dev";
    const currentDate = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const toolIds = [.../* @__PURE__ */ new Set([...legacyToolIds, ...secondToolIds])];
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
` + [`${baseUrl}/`, `${baseUrl}/about`, `${baseUrl}/linktree`, ...toolIds.map((id) => `${baseUrl}/tools/${id}`)].map((url) => `  <url><loc>${url}</loc><lastmod>${currentDate}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`).join("\n") + "\n</urlset>\n";
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    return res.status(200).send(sitemap);
  }
  return res.status(404).json({ error: "API endpoint not found" });
}
export {
  handler as default
};
