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
  FileSignature,
  Stamp,
  Table2,
  TextCursorInput,
  Video,
  VolumeX,
  WandSparkles,
  MonitorUp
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
      slug: "useful-tools",
      title: { en: "Practical calculators and utilities", ar: "\u062D\u0627\u0633\u0628\u0627\u062A \u0648\u0623\u062F\u0648\u0627\u062A \u0639\u0645\u0644\u064A\u0629" },
      description: { en: "Focused everyday, developer, accessibility, and small-business tools that run locally in your browser.", ar: "\u0623\u062F\u0648\u0627\u062A \u064A\u0648\u0645\u064A\u0629 \u0648\u0639\u0645\u0644\u064A\u0629 \u0644\u0644\u0645\u0637\u0648\u0631\u064A\u0646 \u0648\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644 \u0648\u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0635\u063A\u064A\u0631\u0629\u060C \u062A\u0639\u0645\u0644 \u0645\u062D\u0644\u064A\u064B\u0627 \u0641\u064A \u0645\u062A\u0635\u0641\u062D\u0643." },
      intro: { en: "Convert byte units, compare text, inspect URLs and IPv4 networks, create responsive CSS and campaign links, and make transparent estimates for simple business questions.", ar: "\u062D\u0648\u0651\u0644 \u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0648\u0642\u0627\u0631\u0646 \u0627\u0644\u0646\u0635\u0648\u0635\u060C \u0648\u0627\u0641\u062D\u0635 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0634\u0628\u0643\u0627\u062A IPv4\u060C \u0648\u0623\u0646\u0634\u0626 CSS \u0645\u062A\u062C\u0627\u0648\u0628\u064B\u0627 \u0648\u0631\u0648\u0627\u0628\u0637 \u062D\u0645\u0644\u0627\u062A\u060C \u0648\u0627\u062D\u0633\u0628 \u062A\u0642\u062F\u064A\u0631\u0627\u062A \u0648\u0627\u0636\u062D\u0629 \u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0634\u0627\u0626\u0639\u0629." }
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
    { id: "pdf-text-search", group: "documents", op: "pdfTextSearch", form: "pdfTextSearch", accept: "application/pdf,.pdf", files: 1, title: { en: "Search text in a PDF by page", ar: "\u0627\u0644\u0628\u062D\u062B \u0641\u064A \u0646\u0635 PDF \u062D\u0633\u0628 \u0627\u0644\u0635\u0641\u062D\u0629" }, description: { en: "Search selectable PDF text for a literal phrase across all or selected pages; download a JSON report with page numbers, counts and context snippets. Case matching is optional. Image-only scans require OCR and text order or spacing may differ from the visual page. Local limits: 64 MiB, 10,000 pages, 4 million extracted UTF-16 units, 10,000 matches and 2 million snippet characters.", ar: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0639\u0628\u0627\u0631\u0629 \u062D\u0631\u0641\u064A\u0629 \u0641\u064A \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0639\u0628\u0631 \u0643\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0623\u0648 \u0635\u0641\u062D\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629\u060C \u0648\u0646\u0632\u0651\u0644 \u062A\u0642\u0631\u064A\u0631 JSON \u0628\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0648\u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0648\u0627\u0644\u0645\u0642\u062A\u0637\u0641\u0627\u062A \u0627\u0644\u0645\u062D\u064A\u0637\u0629. \u062D\u0633\u0627\u0633\u064A\u0629 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629. \u062A\u062D\u062A\u0627\u062C \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0635\u0648\u0651\u0631\u0629 \u0641\u0642\u0637 \u0625\u0644\u0649 OCR\u060C \u0648\u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C \u0623\u0648 \u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0639\u0646 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0631\u0626\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810000 \u0635\u0641\u062D\u0629 \u06484 \u0645\u0644\u0627\u064A\u064A\u0646 \u0648\u062D\u062F\u0629 UTF-16 \u0645\u0633\u062A\u062E\u0631\u062C\u0629 \u064810000 \u062A\u0637\u0627\u0628\u0642 \u0648\u0645\u0644\u064A\u0648\u0646\u064E\u064A \u062D\u0631\u0641 \u0644\u0644\u0645\u0642\u062A\u0637\u0641\u0627\u062A." } },
    { id: "pdf-to-html", group: "documents", op: "pdfToHtml", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to HTML", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 HTML" }, description: { en: "Export selectable PDF text as a standalone HTML file with separate page sections. Extracted text is escaped; layout, images and scanned-page OCR are not included. Reading order may vary. Limits: 64 MiB, 10,000 pages and 4 million UTF-16 units.", ar: "\u0635\u062F\u0651\u0631 \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0641\u064A PDF \u0643\u0645\u0644\u0641 HTML \u0645\u0633\u062A\u0642\u0644 \u0645\u0639 \u0641\u0635\u0644 \u0627\u0644\u0635\u0641\u062D\u0627\u062A. \u064A\u064F\u0639\u0627\u0644\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C \u0644\u062A\u0623\u0645\u064A\u0646\u0647\u061B \u0648\u0644\u0627 \u064A\u064F\u0646\u0642\u0644 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0623\u0648 \u0627\u0644\u0635\u0648\u0631 \u0648\u0644\u0627 \u064A\u062A\u0648\u0641\u0631 OCR \u0644\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0645\u0633\u0648\u062D\u0629 \u0636\u0648\u0626\u064A\u064B\u0627. \u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810000 \u0635\u0641\u062D\u0629 \u06484 \u0645\u0644\u0627\u064A\u064A\u0646 \u0648\u062D\u062F\u0629 UTF-16." } },
    { id: "pdf-merge", group: "documents", op: "pdfMerge", form: "none", accept: "application/pdf,.pdf", files: 2, title: { en: "Merge PDF files", ar: "\u062F\u0645\u062C \u0645\u0644\u0641\u0627\u062A PDF" }, description: { en: "Merge 2\u201350 PDF files in the selected order into one local PDF. Encrypted PDFs are rejected. Interactive forms, signatures, outlines, embedded attachments and some document metadata may not be preserved. Limits: 64 MiB per file, 128 MiB total input, 2,000 combined pages and 128 MiB output.", ar: "\u0627\u062F\u0645\u062C \u0645\u0646 \u0645\u0644\u0641\u064A PDF \u0625\u0644\u0649 50 \u0645\u0644\u0641\u064B\u0627 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u062D\u062F\u062F \u0641\u064A \u0645\u0644\u0641 PDF \u0648\u0627\u062D\u062F \u0645\u062D\u0644\u064A\u064B\u0627. \u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0634\u0641\u0651\u0631\u0629. \u0642\u062F \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0648\u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0648\u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0645\u0631\u062C\u0639\u064A\u0629 \u0648\u0627\u0644\u0645\u0631\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0648\u0628\u0639\u0636 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0646\u062F. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627\u060C \u06482000 \u0635\u0641\u062D\u0629 \u0645\u062C\u062A\u0645\u0639\u0629 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "pdf-to-png", group: "documents", op: "pdfRenderPng", form: "renderPages", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to PNG images", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 \u0635\u0648\u0631 PNG" }, description: { en: "Render selected PDF pages as sharp PNG images and download them together in a ZIP.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631 PNG \u0648\u0627\u0636\u062D\u0629 \u0648\u0646\u0632\u0651\u0644\u0647\u0627 \u0645\u062C\u0645\u0651\u0639\u0629 \u0641\u064A ZIP." } },
    { id: "pdf-to-webp", group: "documents", op: "pdfRenderWebp", form: "renderPages", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to WebP images", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 \u0635\u0648\u0631 WebP" }, description: { en: "Render selected PDF pages as WebP images at a scale you choose; the browser must support WebP export.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631 WebP \u0628\u0627\u0644\u062F\u0642\u0629 \u0627\u0644\u062A\u064A \u062A\u062E\u062A\u0627\u0631\u0647\u0627\u061B \u0648\u064A\u0634\u062A\u0631\u0637 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u062A\u0635\u062F\u064A\u0631 WebP." } },
    { id: "images-to-pdf", group: "documents", op: "pdfImagesToPdf", form: "none", accept: "image/png,image/jpeg,.png,.jpg,.jpeg", files: 1, title: { en: "Images to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u0631 \u0625\u0644\u0649 PDF" }, description: { en: "Place one or more PNG or JPEG images into a downloadable PDF, one image per page, with proportions preserved.", ar: "\u0636\u0639 \u0635\u0648\u0631\u0629 PNG \u0623\u0648 JPEG \u0648\u0627\u062D\u062F\u0629 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0641\u064A \u0645\u0644\u0641 PDF \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0646\u0632\u064A\u0644\u060C \u0628\u062D\u064A\u062B \u062A\u0643\u0648\u0646 \u0643\u0644 \u0635\u0648\u0631\u0629 \u0641\u064A \u0635\u0641\u062D\u0629 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u062A\u0646\u0627\u0633\u0628 \u0627\u0644\u0623\u0628\u0639\u0627\u062F." } },
    { id: "pdf-extract-images", group: "documents", op: "pdfExtractImages", form: "pdfExtractImages", accept: "application/pdf,.pdf", files: 1, title: { en: "Extract embedded PDF images", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0641\u064A PDF" }, description: { en: "Extract supported embedded PDF image objects as decoded PNG files; this does not render whole pages or preserve original compression bytes.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0643\u0627\u0626\u0646\u0627\u062A \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0641\u064A PDF \u0643\u0645\u0644\u0641\u0627\u062A PNG \u0645\u0641\u0643\u0648\u0643\u0629\u061B \u0644\u0627 \u062A\u064F\u0639\u0631\u0636 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0643\u0627\u0645\u0644\u0629 \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0628\u0627\u064A\u062A\u0627\u062A \u0627\u0644\u0636\u063A\u0637 \u0627\u0644\u0623\u0635\u0644\u064A\u0629." } },
    { id: "pdf-extract-attachments", group: "documents", op: "pdfExtractAttachments", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Extract embedded PDF attachments", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0645\u0631\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0641\u064A PDF" }, description: { en: "Extract files from the PDF EmbeddedFiles name tree locally, individually or as ZIP. File-attachment annotations, encrypted PDFs, unsupported filters and DecodeParms are not supported. Limits: 32 MiB input, 100 attachments, 10 MiB each and 50 MiB total; parsing may consume additional memory or CPU. Requires browser DecompressionStream for compressed attachments. Do not open unexpected attachments.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0645\u062D\u0644\u064A\u064B\u0627 \u0645\u0646 \u0634\u062C\u0631\u0629 EmbeddedFiles \u0641\u064A PDF\u060C \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u0644\u0627 \u062A\u064F\u062F\u0639\u0645 \u0645\u0631\u0641\u0642\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0623\u0648 \u0645\u0644\u0641\u0627\u062A PDF \u0627\u0644\u0645\u0634\u0641\u0651\u0631\u0629 \u0623\u0648 \u0627\u0644\u0645\u0631\u0634\u062D\u0627\u062A \u0648\u0645\u0639\u0644\u0645\u0627\u062A \u0627\u0644\u0641\u0643 \u063A\u064A\u0631 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 32 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u0648100 \u0645\u0631\u0641\u0642\u060C \u064810 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0645\u0631\u0641\u0642 \u064850 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627\u061B \u0648\u0642\u062F \u064A\u0633\u062A\u0647\u0644\u0643 \u062A\u062D\u0644\u064A\u0644 PDF \u0630\u0627\u0643\u0631\u0629 \u0623\u0648 \u0645\u0639\u0627\u0644\u062C\u0629 \u0625\u0636\u0627\u0641\u064A\u0629. \u062A\u062A\u0637\u0644\u0628 \u0627\u0644\u0645\u0631\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u0636\u063A\u0648\u0637\u0629 \u062F\u0639\u0645 DecompressionStream \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0644\u0627 \u062A\u0641\u062A\u062D \u0645\u0631\u0641\u0642\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639\u0629." } },
    { id: "pdf-to-jpg", group: "documents", op: "pdfRenderJpg", form: "renderPages", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF to JPG images", ar: "\u062A\u062D\u0648\u064A\u0644 PDF \u0625\u0644\u0649 \u0635\u0648\u0631 JPG" }, description: { en: "Render PDF pages as compact JPEG images at a resolution you choose.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0625\u0644\u0649 \u0635\u0648\u0631 JPEG \u0628\u062D\u062C\u0645 \u0645\u0646\u0627\u0633\u0628 \u0648\u0628\u062F\u0642\u0629 \u062A\u062E\u062A\u0627\u0631\u0647\u0627." } },
    { id: "pdf-split-pages", group: "documents", op: "pdfSplit", form: "splitPages", accept: "application/pdf,.pdf", files: 1, title: { en: "Split PDF into page groups", ar: "\u062A\u0642\u0633\u064A\u0645 PDF \u0625\u0644\u0649 \u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0635\u0641\u062D\u0627\u062A" }, description: { en: "Split a long PDF into separate files using page ranges such as 1-3, 4-8.", ar: "\u0642\u0633\u0651\u0645 \u0645\u0644\u0641 PDF \u0625\u0644\u0649 \u0645\u0644\u0641\u0627\u062A \u0645\u0646\u0641\u0635\u0644\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0646\u0637\u0627\u0642\u0627\u062A \u0645\u062B\u0644 1-3 \u06484-8." } },
    { id: "pdf-extract-pages", group: "documents", op: "pdfExtract", form: "pageList", accept: "application/pdf,.pdf", files: 1, title: { en: "Extract PDF pages", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0635\u0641\u062D\u0627\u062A \u0645\u0646 PDF" }, description: { en: "Keep only the page numbers you choose and save them as a new PDF.", ar: "\u0627\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u062E\u062A\u0627\u0631\u0647\u0627 \u0641\u0642\u0637 \u0648\u0627\u062D\u0641\u0638\u0647\u0627 \u0641\u064A \u0645\u0644\u0641 PDF \u062C\u062F\u064A\u062F." } },
    { id: "pdf-delete-pages", group: "documents", op: "pdfDelete", form: "pageList", accept: "application/pdf,.pdf", files: 1, title: { en: "Delete PDF pages", ar: "\u062D\u0630\u0641 \u0635\u0641\u062D\u0627\u062A \u0645\u0646 PDF" }, description: { en: "Remove selected pages from a PDF while preserving the remaining page order.", ar: "\u0627\u062D\u0630\u0641 \u0635\u0641\u062D\u0627\u062A \u0645\u062D\u062F\u062F\u0629 \u0645\u0646 PDF \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u062A\u0628\u0642\u064A\u0629." } },
    { id: "pdf-reorder-pages", group: "documents", op: "pdfReorder", form: "pageOrder", accept: "application/pdf,.pdf", files: 1, title: { en: "Reorder PDF pages", ar: "\u0625\u0639\u0627\u062F\u0629 \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Arrange every PDF page in a custom order, for example 3,1,2,4.", ar: "\u0631\u062A\u0651\u0628 \u0635\u0641\u062D\u0627\u062A PDF \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0630\u064A \u062A\u0631\u064A\u062F\u0647\u060C \u0645\u062B\u0644 3\u060C1\u060C2\u060C4." } },
    { id: "pdf-duplicate-pages", group: "documents", op: "pdfDuplicate", form: "duplicatePages", accept: "application/pdf,.pdf", files: 1, title: { en: "Duplicate PDF pages", ar: "\u0646\u0633\u062E \u0635\u0641\u062D\u0627\u062A PDF \u0645\u0643\u0631\u0631\u0629" }, description: { en: "Repeat every page in order a chosen number of times and save one PDF.", ar: "\u0643\u0631\u0651\u0631 \u0643\u0644 \u0635\u0641\u062D\u0629 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0639\u062F\u062F\u064B\u0627 \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0627\u062D\u0641\u0638 \u0645\u0644\u0641 PDF \u0648\u0627\u062D\u062F\u064B\u0627." } },
    { id: "pdf-n-up", group: "documents", op: "pdfNUp", form: "pdfNUp", accept: "application/pdf,.pdf", files: 1, title: { en: "Arrange PDF pages on one sheet (N-up)", ar: "\u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A PDF \u0645\u062A\u0639\u062F\u062F\u0629 \u0639\u0644\u0649 \u0648\u0631\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 (N-up)" }, description: { en: "Place 2 or 4 PDF pages per A4 or Letter sheet with automatic or chosen orientation and a bounded gap. Pages are embedded as visual content: encrypted PDFs are rejected, and hyperlinks, annotations, interactive forms, and digital signatures are not preserved by this operation. Limit: 64 MiB and 10,000 input pages.", ar: "\u0636\u0639 \u0635\u0641\u062D\u062A\u064A\u0646 \u0623\u0648 4 \u0635\u0641\u062D\u0627\u062A PDF \u0641\u064A \u0648\u0631\u0642\u0629 A4 \u0623\u0648 Letter \u0645\u0639 \u0627\u062A\u062C\u0627\u0647 \u062A\u0644\u0642\u0627\u0626\u064A \u0623\u0648 \u0645\u062D\u062F\u062F \u0648\u0641\u0627\u0635\u0644 \u0645\u0636\u0628\u0648\u0637. \u062A\u064F\u0636\u0645\u0651\u0646 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0643\u0645\u062D\u062A\u0648\u0649 \u0645\u0631\u0626\u064A\u061B \u062A\u064F\u0631\u0641\u0636 \u0645\u0644\u0641\u0627\u062A PDF \u0627\u0644\u0645\u0634\u0641\u0631\u0629\u060C \u0648\u0644\u0627 \u064A\u062D\u0627\u0641\u0638 \u0647\u0630\u0627 \u0627\u0644\u0625\u062C\u0631\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0623\u0648 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0623\u0648 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0623\u0648 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629. \u0627\u0644\u062D\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810000 \u0635\u0641\u062D\u0629 \u0625\u062F\u062E\u0627\u0644." } },
    { id: "pdf-interleave-scans", group: "documents", op: "pdfInterleaveScans", form: "pdfInterleave", accept: "application/pdf,.pdf", files: 2, title: { en: "Interleave scanned front and back pages", ar: "\u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0633\u062D \u0627\u0644\u0623\u0645\u0627\u0645\u064A\u0629 \u0648\u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0628\u0627\u0644\u062A\u0646\u0627\u0648\u0628" }, description: { en: "Combine a front-side scan PDF and a back-side scan PDF into alternating page order. Choose which file contains the fronts, and whether back pages were scanned forward or in reverse. The front PDF may contain one extra final page; files are limited to 64 MiB each and 10,000 pages combined. Document-level features may not be preserved.", ar: "\u0627\u062F\u0645\u062C \u0645\u0644\u0641 \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0648\u062C\u0647 \u0627\u0644\u0623\u0645\u0627\u0645\u064A \u0648\u0645\u0644\u0641 \u0627\u0644\u0648\u062C\u0647 \u0627\u0644\u062E\u0644\u0641\u064A \u0628\u0627\u0644\u062A\u0646\u0627\u0648\u0628. \u062D\u062F\u0651\u062F \u0645\u0644\u0641 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0623\u0645\u0627\u0645\u064A\u0629 \u0648\u0627\u062E\u062A\u0631 \u0645\u0627 \u0625\u0630\u0627 \u0643\u0627\u0646 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0643\u0645\u0627 \u0645\u064F\u0633\u062D \u0623\u0648 \u0645\u0639\u0643\u0648\u0633\u064B\u0627. \u064A\u064F\u0633\u0645\u062D \u0628\u0635\u0641\u062D\u0629 \u0623\u0645\u0627\u0645\u064A\u0629 \u0623\u062E\u064A\u0631\u0629 \u0632\u0627\u0626\u062F\u0629\u061B \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641 \u064810,000 \u0635\u0641\u062D\u0629 \u0625\u062C\u0645\u0627\u0644\u064B\u0627. \u0642\u062F \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0645\u064A\u0632\u0627\u062A \u0639\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0646\u062F." } },
    { id: "pdf-reverse-pages", group: "documents", op: "pdfReverse", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Reverse PDF pages", ar: "\u0639\u0643\u0633 \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Reverse the document page order and save a new PDF. Page numbers mean document order, not printed page labels. Input is limited to 64 MiB and 10,000 pages; the new PDF may not preserve document-level features.", ar: "\u0627\u0639\u0643\u0633 \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0646\u062F \u0648\u0627\u062D\u0641\u0638 PDF \u062C\u062F\u064A\u062F\u064B\u0627. \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u062A\u0639\u0646\u064A \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u060C \u0644\u0627 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0637\u0628\u0648\u0639. \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810,000 \u0635\u0641\u062D\u0629\u061B \u0648\u0642\u062F \u0644\u0627 \u064A\u062D\u0627\u0641\u0638 PDF \u0627\u0644\u062C\u062F\u064A\u062F \u0639\u0644\u0649 \u0627\u0644\u0645\u064A\u0632\u0627\u062A \u0639\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0646\u062F." } },
    { id: "pdf-extract-odd-pages", group: "documents", op: "pdfExtractOdd", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Extract odd PDF pages", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0641\u0631\u062F\u064A\u0629 \u0645\u0646 PDF" }, description: { en: "Extract document pages 1, 3, 5, and so on into a new PDF. Page numbers mean document order, not printed page labels. Input is limited to 64 MiB and 10,000 pages; the new PDF may not preserve document-level features.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0646\u062F 1 \u06483 \u06485 \u0648\u0645\u0627 \u0628\u0639\u062F\u0647\u0627 \u0625\u0644\u0649 PDF \u062C\u062F\u064A\u062F. \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u062A\u0639\u0646\u064A \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u060C \u0644\u0627 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0637\u0628\u0648\u0639. \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810,000 \u0635\u0641\u062D\u0629\u061B \u0648\u0642\u062F \u0644\u0627 \u064A\u062D\u0627\u0641\u0638 PDF \u0627\u0644\u062C\u062F\u064A\u062F \u0639\u0644\u0649 \u0627\u0644\u0645\u064A\u0632\u0627\u062A \u0639\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0646\u062F." } },
    { id: "pdf-extract-even-pages", group: "documents", op: "pdfExtractEven", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Extract even PDF pages", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0632\u0648\u062C\u064A\u0629 \u0645\u0646 PDF" }, description: { en: "Extract document pages 2, 4, 6, and so on into a new PDF. Page numbers mean document order, not printed page labels. Input is limited to 64 MiB and 10,000 pages; the new PDF may not preserve document-level features.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0646\u062F 2 \u06484 \u06486 \u0648\u0645\u0627 \u0628\u0639\u062F\u0647\u0627 \u0625\u0644\u0649 PDF \u062C\u062F\u064A\u062F. \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u062A\u0639\u0646\u064A \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u060C \u0644\u0627 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0637\u0628\u0648\u0639. \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810,000 \u0635\u0641\u062D\u0629\u061B \u0648\u0642\u062F \u0644\u0627 \u064A\u062D\u0627\u0641\u0638 PDF \u0627\u0644\u062C\u062F\u064A\u062F \u0639\u0644\u0649 \u0627\u0644\u0645\u064A\u0632\u0627\u062A \u0639\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0646\u062F." } },
    { id: "pdf-rotate-pages", group: "documents", op: "pdfRotate", form: "pdfRotate", accept: "application/pdf,.pdf", files: 1, title: { en: "Rotate selected PDF pages", ar: "\u062A\u062F\u0648\u064A\u0631 \u0635\u0641\u062D\u0627\u062A \u0645\u062D\u062F\u062F\u0629 \u0645\u0646 PDF" }, description: { en: "Rotate all or selected PDF pages by 90, 180 or 270 degrees clockwise without rasterizing. Editing may invalidate digital signatures and affect advanced features. Limits: 64 MiB input and output, 10,000 pages. Encrypted PDFs are unsupported.", ar: "\u062F\u0648\u0651\u0631 \u0643\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0623\u0648 \u0635\u0641\u062D\u0627\u062A \u0645\u062D\u062F\u062F\u0629 \u0628\u0632\u0627\u0648\u064A\u0629 90 \u0623\u0648 180 \u0623\u0648 270 \u062F\u0631\u062C\u0629 \u0645\u0639 \u0639\u0642\u0627\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0629 \u062F\u0648\u0646 \u062A\u062D\u0648\u064A\u0644\u0647\u0627 \u0625\u0644\u0649 \u0635\u0648\u0631. \u0642\u062F \u064A\u064F\u0628\u0637\u0644 \u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0623\u0648 \u064A\u0624\u062B\u0631 \u0641\u064A \u0627\u0644\u0645\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u062A\u0642\u062F\u0645\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0625\u062E\u0631\u0627\u062C \u064810000 \u0635\u0641\u062D\u0629. \u0644\u0627 \u062A\u064F\u062F\u0639\u0645 \u0645\u0644\u0641\u0627\u062A PDF \u0627\u0644\u0645\u0634\u0641\u0631\u0629." } },
    { id: "pdf-page-numbers", group: "documents", op: "pdfPageNumbers", form: "pageNumbers", accept: "application/pdf,.pdf", files: 1, title: { en: "Add PDF page numbers", ar: "\u0625\u0636\u0627\u0641\u0629 \u0623\u0631\u0642\u0627\u0645 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Add numbered footers to PDF pages with a starting number and adjustable size.", ar: "\u0623\u0636\u0641 \u062A\u0631\u0642\u064A\u0645\u064B\u0627 \u0623\u0633\u0641\u0644 \u0635\u0641\u062D\u0627\u062A PDF \u0645\u0639 \u062A\u062D\u062F\u064A\u062F \u0631\u0642\u0645 \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u062D\u062C\u0645 \u0627\u0644\u062E\u0637." } },
    { id: "pdf-bates-numbering", group: "documents", op: "pdfBates", form: "batesNumbering", accept: "application/pdf,.pdf", files: 1, title: { en: "Add Bates numbers to a PDF", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0631\u0642\u064A\u0645 Bates \u0625\u0644\u0649 PDF" }, description: { en: "Stamp sequential Bates identifiers with a prefix, padded digits, and placement.", ar: "\u0623\u0636\u0641 \u0645\u0639\u0631\u0651\u0641\u0627\u062A Bates \u0645\u062A\u0633\u0644\u0633\u0644\u0629 \u0628\u0628\u0627\u062F\u0626\u0629 \u0648\u062E\u0627\u0646\u0627\u062A \u0645\u0645\u0644\u0648\u0621\u0629 \u0648\u0645\u0648\u0636\u0639 \u062A\u062E\u062A\u0627\u0631\u0647." } },
    { id: "pdf-watermark", group: "documents", op: "pdfWatermark", form: "watermark", accept: "application/pdf,.pdf", files: 1, title: { en: "Watermark a PDF", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0625\u0644\u0649 PDF" }, description: { en: "Stamp a light, angled text watermark across each page of a PDF.", ar: "\u0636\u0639 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0646\u0635\u064A\u0629 \u0645\u0627\u0626\u0644\u0629 \u0648\u0634\u0641\u0627\u0641\u0629 \u0639\u0644\u0649 \u0635\u0641\u062D\u0627\u062A \u0645\u0644\u0641 PDF." } },
    { id: "pdf-image-watermark", group: "documents", op: "pdfImageWatermark", form: "pdfImageWatermark", accept: "application/pdf,image/png,image/jpeg,.pdf,.png,.jpg,.jpeg", files: 2, title: { en: "Add an image watermark to a PDF", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0628\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 PDF" }, description: { en: "Place a transparent PNG or JPEG logo or stamp on every PDF page. Choose the position, relative width, and opacity. Limits: 64 MiB PDF, 25 MiB image, 2,000 pages, and 20 megapixels per watermark image. Editing can invalidate digital signatures.", ar: "\u0636\u0639 \u0634\u0639\u0627\u0631\u064B\u0627 \u0623\u0648 \u062E\u062A\u0645\u064B\u0627 \u0634\u0641\u0627\u0641\u064B\u0627 \u0628\u0635\u064A\u063A\u0629 PNG \u0623\u0648 JPEG \u0639\u0644\u0649 \u0643\u0644 \u0635\u0641\u062D\u0629 PDF. \u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0648\u0636\u0639 \u0648\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0646\u0633\u0628\u064A \u0648\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641 PDF\u060C \u064825 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0635\u0648\u0631\u0629\u060C \u06482,000 \u0635\u0641\u062D\u0629\u060C \u064820 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629. \u0642\u062F \u064A\u0624\u062F\u064A \u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0625\u0644\u0649 \u0625\u0628\u0637\u0627\u0644 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629." } },
    { id: "pdf-header-footer", group: "documents", op: "pdfHeaderFooter", form: "headerFooter", accept: "application/pdf,.pdf", files: 1, title: { en: "Add PDF headers and footers", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0631\u0648\u064A\u0633\u0629 \u0648\u062A\u0630\u064A\u064A\u0644 \u0625\u0644\u0649 PDF" }, description: { en: "Add custom header or footer text to every page, with optional page numbering.", ar: "\u0623\u0636\u0641 \u0646\u0635\u064B\u0627 \u0645\u062E\u0635\u0635\u064B\u0627 \u0641\u064A \u062A\u0631\u0648\u064A\u0633\u0629 \u0623\u0648 \u062A\u0630\u064A\u064A\u0644 \u0643\u0644 \u0635\u0641\u062D\u0629 \u0645\u0639 \u062E\u064A\u0627\u0631 \u062A\u0631\u0642\u064A\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A." } },
    { id: "pdf-add-blank-pages", group: "documents", op: "pdfBlankPages", form: "blankPages", accept: "application/pdf,.pdf", files: 1, title: { en: "Insert blank PDF pages", ar: "\u0625\u062F\u0631\u0627\u062C \u0635\u0641\u062D\u0627\u062A \u0641\u0627\u0631\u063A\u0629 \u0641\u064A PDF" }, description: { en: "Insert one or more blank pages before a selected page in an existing PDF.", ar: "\u0623\u062F\u0631\u062C \u0635\u0641\u062D\u0629 \u0641\u0627\u0631\u063A\u0629 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0642\u0628\u0644 \u0635\u0641\u062D\u0629 \u062A\u062E\u062A\u0627\u0631\u0647\u0627 \u062F\u0627\u062E\u0644 \u0645\u0644\u0641 PDF." } },
    { id: "pdf-crop-margins", group: "documents", op: "pdfCrop", form: "pdfMargins", accept: "application/pdf,.pdf", files: 1, title: { en: "Crop PDF page margins", ar: "\u0642\u0635 \u0647\u0648\u0627\u0645\u0634 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Trim equal page margins from a PDF using a point measurement.", ar: "\u0627\u0642\u0635\u0635 \u0647\u0648\u0627\u0645\u0634 \u0635\u0641\u062D\u0627\u062A PDF \u0628\u0645\u0642\u062F\u0627\u0631 \u0645\u062A\u0633\u0627\u0648\u064D \u062A\u062D\u062F\u062F\u0647 \u0628\u0627\u0644\u0646\u0642\u0627\u0637." } },
    { id: "pdf-edit-metadata", group: "documents", op: "pdfEditMetadata", form: "pdfMetadata", accept: "application/pdf,.pdf", files: 1, title: { en: "Edit PDF metadata", ar: "\u062A\u062D\u0631\u064A\u0631 \u0628\u064A\u0627\u0646\u0627\u062A PDF \u0627\u0644\u0648\u0635\u0641\u064A\u0629" }, description: { en: "Set a PDF title, author, subject, and keywords before saving a fresh copy.", ar: "\u062D\u0631\u0651\u0631 \u0639\u0646\u0648\u0627\u0646 PDF \u0648\u0645\u0624\u0644\u0641\u0647 \u0648\u0645\u0648\u0636\u0648\u0639\u0647 \u0648\u0643\u0644\u0645\u0627\u062A\u0647 \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u062B\u0645 \u0627\u062D\u0641\u0638 \u0646\u0633\u062E\u0629 \u062C\u062F\u064A\u062F\u0629." } },
    { id: "pdf-clean-metadata", group: "documents", op: "pdfCleanMetadata", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Remove PDF metadata", ar: "\u0625\u0632\u0627\u0644\u0629 \u0628\u064A\u0627\u0646\u0627\u062A PDF \u0627\u0644\u0648\u0635\u0641\u064A\u0629" }, description: { en: "Clear common document metadata fields and download a cleaned PDF copy.", ar: "\u0627\u0645\u0633\u062D \u062D\u0642\u0648\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u0646\u062F \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E\u0629 \u0645\u0646\u0642\u062D\u0629." } },
    { id: "pdf-fill-form", group: "documents", op: "pdfFillForm", form: "pdfFormValues", accept: "application/pdf,.pdf", files: 1, title: { en: "Fill PDF form fields", ar: "\u062A\u0639\u0628\u0626\u0629 \u062D\u0642\u0648\u0644 \u0646\u0645\u0627\u0630\u062C PDF" }, description: { en: "List the interactive fields in a PDF form, enter values by field name, and save them.", ar: "\u0627\u0639\u0631\u0636 \u0627\u0644\u062D\u0642\u0648\u0644 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0641\u064A \u0646\u0645\u0648\u0630\u062C PDF\u060C \u0648\u0623\u062F\u062E\u0644 \u0627\u0644\u0642\u064A\u0645 \u062D\u0633\u0628 \u0627\u0633\u0645 \u0627\u0644\u062D\u0642\u0644 \u0648\u0627\u062D\u0641\u0638\u0647\u0627." } },
    { id: "pdf-flatten-form", group: "documents", op: "pdfFlattenForm", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Flatten a PDF form", ar: "\u062A\u0633\u0637\u064A\u062D \u0646\u0645\u0648\u0630\u062C PDF" }, description: { en: "Flatten supported PDF form fields into page content so their current values are fixed.", ar: "\u062D\u0648\u0651\u0644 \u062D\u0642\u0648\u0644 \u0646\u0645\u0648\u0630\u062C PDF \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 \u0645\u062D\u062A\u0648\u0649 \u062B\u0627\u0628\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0641\u062D\u0629." } },
    { id: "pdf-page-report", group: "documents", op: "pdfPageReport", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF page size report", ar: "\u062A\u0642\u0631\u064A\u0631 \u0623\u062D\u062C\u0627\u0645 \u0635\u0641\u062D\u0627\u062A PDF" }, description: { en: "Inspect page count, dimensions, rotation, and common metadata in a PDF.", ar: "\u0627\u0641\u062D\u0635 \u0639\u062F\u062F \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0648\u0623\u0628\u0639\u0627\u062F\u0647\u0627 \u0648\u0627\u062A\u062C\u0627\u0647\u0647\u0627 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0641\u064A PDF." } },
    { id: "pdf-compare-text", group: "documents", op: "pdfCompare", form: "none", accept: "application/pdf,.pdf", files: 2, title: { en: "Compare text in two PDFs", ar: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0627\u0644\u0646\u0635 \u0628\u064A\u0646 \u0645\u0644\u0641\u064A PDF" }, description: { en: "Extract text from two PDFs and show the lines that differ between them.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0645\u0646 \u0645\u0644\u0641\u064A PDF \u0648\u0627\u0639\u0631\u0636 \u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u0645\u062E\u062A\u0644\u0641\u0629 \u0628\u064A\u0646\u0647\u0645\u0627." } },
    { id: "pdf-word-counter", group: "documents", op: "pdfWordCounter", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Count words in a PDF", ar: "\u0639\u062F\u0651 \u0643\u0644\u0645\u0627\u062A PDF" }, description: { en: "Estimate words, characters and reading time from selectable text, overall and per page. No OCR. Limits: 64 MiB, 10,000 pages and 4 million UTF-16 units.", ar: "\u0642\u062F\u0651\u0631 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0648\u0627\u0644\u0623\u062D\u0631\u0641 \u0648\u0632\u0645\u0646 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0645\u0646 \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0648\u0644\u0643\u0644 \u0635\u0641\u062D\u0629\u060C \u062F\u0648\u0646 OCR. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810000 \u0635\u0641\u062D\u0629 \u06484 \u0645\u0644\u0627\u064A\u064A\u0646 \u0648\u062D\u062F\u0629 UTF-16." } },
    { id: "pdf-resave", group: "documents", op: "pdfResave", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Rebuild a PDF copy", ar: "\u0625\u0639\u0627\u062F\u0629 \u062D\u0641\u0638 \u0646\u0633\u062E\u0629 PDF" }, description: { en: "Open and resave a supported PDF locally to rebuild its document structure.", ar: "\u0627\u0641\u062A\u062D \u0645\u0644\u0641 PDF \u0645\u062F\u0639\u0648\u0645\u064B\u0627 \u0648\u0623\u0639\u062F \u062D\u0641\u0638\u0647 \u0645\u062D\u0644\u064A\u064B\u0627 \u0644\u0625\u0639\u0627\u062F\u0629 \u0628\u0646\u0627\u0621 \u0628\u0646\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F." } },
    { id: "pdf-raster-compress", group: "documents", op: "pdfRasterCompress", form: "pdfQuality", accept: "application/pdf,.pdf", files: 1, title: { en: "Reduce PDF size by rasterizing", ar: "\u062A\u0642\u0644\u064A\u0644 \u062D\u062C\u0645 PDF \u0628\u062A\u062D\u0648\u064A\u0644\u0647 \u0625\u0644\u0649 \u0635\u0648\u0631" }, description: { en: "Create a smaller image-based PDF by rendering pages at a chosen quality; selectable text is not preserved.", ar: "\u0623\u0646\u0634\u0626 PDF \u0623\u0635\u063A\u0631 \u0628\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0625\u0644\u0649 \u0635\u0648\u0631 \u0628\u0627\u0644\u062C\u0648\u062F\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629\u061B \u0644\u0646 \u064A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u062A\u062D\u062F\u064A\u062F." } },
    { id: "pdf-target-size-compress", group: "documents", op: "pdfTargetSizeCompress", form: "pdfTargetSize", accept: "application/pdf,.pdf", files: 1, title: { en: "Compress PDF toward a target size", ar: "\u0636\u063A\u0637 PDF \u0628\u0627\u062A\u062C\u0627\u0647 \u062D\u062C\u0645 \u0645\u0633\u062A\u0647\u062F\u0641" }, description: { en: "Sample up to five raster settings to approach a chosen output size and report the actual result; the target may not be reached. If the source already meets the target, it is copied unchanged. Output pages are images, not searchable text. Links, annotations, forms, bookmarks, metadata and digital signatures are not preserved by raster output. Limits: 64 MiB input/output, 30 pages and 40 million pixels at the highest setting.", ar: "\u062C\u0631\u0651\u0628 \u062D\u062A\u0649 \u062E\u0645\u0633 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0646\u0642\u0637\u064A\u0629 \u0644\u0644\u0627\u0642\u062A\u0631\u0627\u0628 \u0645\u0646 \u062D\u062C\u0645 \u0625\u062E\u0631\u0627\u062C \u062A\u062E\u062A\u0627\u0631\u0647\u060C \u0648\u0627\u0639\u0631\u0636 \u0627\u0644\u062D\u062C\u0645 \u0627\u0644\u0641\u0639\u0644\u064A\u061B \u0642\u062F \u0644\u0627 \u064A\u062A\u062D\u0642\u0642 \u0627\u0644\u0647\u062F\u0641. \u0625\u0630\u0627 \u0643\u0627\u0646 \u0627\u0644\u0645\u0635\u062F\u0631 \u064A\u062D\u0642\u0642 \u0627\u0644\u0647\u062F\u0641 \u0628\u0627\u0644\u0641\u0639\u0644\u060C \u064A\u064F\u0646\u0633\u062E \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631. \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0646\u0627\u062A\u062C \u0635\u0648\u0631 \u0648\u0644\u064A\u0633\u062A \u0646\u0635\u064B\u0627 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u0628\u062D\u062B. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0623\u0648 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0623\u0648 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0623\u0648 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0645\u0631\u062C\u0639\u064A\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0623\u0648 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0646\u0627\u062A\u062C \u0627\u0644\u0646\u0642\u0637\u064A. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0625\u062E\u0631\u0627\u062C\u060C \u064830 \u0635\u0641\u062D\u0629\u060C \u064840 \u0645\u0644\u064A\u0648\u0646 \u0628\u0643\u0633\u0644 \u0639\u0646\u062F \u0623\u0639\u0644\u0649 \u0625\u0639\u062F\u0627\u062F." } },
    { id: "docx-to-text", group: "documents", op: "docxToText", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to text", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 \u0646\u0635" }, description: { en: "Extract paragraphs and table text from a DOCX document into a plain text file.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0648\u0646\u0635\u0648\u0635 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0645\u0646 \u0645\u0633\u062A\u0646\u062F DOCX \u0625\u0644\u0649 \u0645\u0644\u0641 \u0646\u0635\u064A." } },
    { id: "docx-to-json", group: "documents", op: "docxToJson", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to paragraph JSON", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 \u0641\u0642\u0631\u0627\u062A JSON" }, description: { en: "Extract non-empty paragraphs from a DOCX file into a JSON array with the source filename. Document layout, images and formatting are not represented; extraction is local and text order follows the DOCX reading flow.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0645\u0646 DOCX \u0625\u0644\u0649 \u0645\u0635\u0641\u0648\u0641\u0629 JSON \u0645\u0639 \u0627\u0633\u0645 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u0635\u062F\u0631. \u0644\u0627 \u064A\u0645\u062B\u0651\u0644 \u0627\u0644\u0646\u0627\u062A\u062C \u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0645\u0633\u062A\u0646\u062F \u0623\u0648 \u0635\u0648\u0631\u0647 \u0623\u0648 \u062A\u0646\u0633\u064A\u0642\u0647\u061B \u0648\u064A\u062C\u0631\u064A \u0627\u0644\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0645\u062D\u0644\u064A\u064B\u0627 \u0645\u0639 \u0627\u062A\u0628\u0627\u0639 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0641\u064A DOCX." } },
    { id: "docx-extract-images", group: "documents", op: "docxExtractImages", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Extract images from Word DOCX", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0635\u0648\u0631 \u0645\u0646 Word DOCX" }, description: { en: "Collect embedded media from a DOCX into a ZIP with safe filenames and a source-part index. This extracts media files; it does not render the document. Local limits: 64 MiB input and 96 MiB extracted media.", ar: "\u0627\u062C\u0645\u0639 \u0627\u0644\u0648\u0633\u0627\u0626\u0637 \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0641\u064A DOCX \u062F\u0627\u062E\u0644 ZIP \u0628\u0623\u0633\u0645\u0627\u0621 \u0645\u0644\u0641\u0627\u062A \u0622\u0645\u0646\u0629 \u0648\u0641\u0647\u0631\u0633 \u0644\u0623\u062C\u0632\u0627\u0626\u0647\u0627 \u0627\u0644\u0645\u0635\u062F\u0631\u064A\u0629. \u064A\u0633\u062A\u062E\u0631\u062C \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0648\u0633\u0627\u0626\u0637 \u0648\u0644\u0627 \u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u0633\u062A\u0646\u062F. \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062D\u0644\u064A\u0629: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064896 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0648\u0633\u0627\u0626\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C\u0629." } },
    { id: "docx-comments-report", group: "documents", op: "docxCommentsReport", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Report Word review comments", ar: "\u062A\u0642\u0631\u064A\u0631 \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0641\u064A Word" }, description: { en: "Export standard DOCX review comments as JSON with ID, author, date, text and the first anchored paragraph when available. Extended comment formats may not appear; processing stays local.", ar: "\u0635\u062F\u0651\u0631 \u062A\u0639\u0644\u064A\u0642\u0627\u062A DOCX \u0627\u0644\u0642\u064A\u0627\u0633\u064A\u0629 \u0628\u0635\u064A\u063A\u0629 JSON \u0645\u0639 \u0627\u0644\u0645\u0639\u0631\u0651\u0641 \u0648\u0627\u0644\u0643\u0627\u062A\u0628 \u0648\u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0648\u0627\u0644\u0646\u0635 \u0648\u0623\u0648\u0644 \u0641\u0642\u0631\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0639\u0646\u062F \u062A\u0648\u0641\u0631\u0647\u0627. \u0642\u062F \u0644\u0627 \u062A\u0638\u0647\u0631 \u0635\u064A\u063A \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0627\u0644\u0645\u0648\u0633\u0639\u0629\u061B \u0648\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "pptx-to-text", group: "documents", op: "pptxToText", form: "none", accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation", files: 1, title: { en: "PowerPoint PPTX to text", ar: "\u062A\u062D\u0648\u064A\u0644 PowerPoint PPTX \u0625\u0644\u0649 \u0646\u0635" }, description: { en: "Extract text from slide shapes in presentation order to a plain text file. Speaker notes, chart labels, images and visual layout are not included. Local limits: 1,000 slides and 16 MiB text output.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0646\u0635 \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u0634\u0631\u0627\u0626\u062D \u0628\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0639\u0631\u0636 \u0625\u0644\u0649 \u0645\u0644\u0641 \u0646\u0635\u064A. \u0644\u0627 \u064A\u0634\u0645\u0644 \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u062B \u0623\u0648 \u062A\u0633\u0645\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0623\u0648 \u0627\u0644\u0635\u0648\u0631 \u0623\u0648 \u0627\u0644\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0645\u0631\u0626\u064A. \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062D\u0644\u064A\u0629: 1000 \u0634\u0631\u064A\u062D\u0629 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0646\u0635." } },
    { id: "pptx-speaker-notes", group: "documents", op: "pptxNotesToText", form: "none", accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation", files: 1, title: { en: "Extract PowerPoint speaker notes", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u062B \u0645\u0646 PowerPoint" }, description: { en: "Export text from speaker-note body placeholders and associate it with slides when package relationships identify them. Slide text, layout and non-text note content are excluded; processing is local.", ar: "\u0635\u062F\u0651\u0631 \u0627\u0644\u0646\u0635 \u0645\u0646 \u0645\u0648\u0627\u0636\u0639 \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u062B \u0648\u0627\u0631\u0628\u0637\u0647 \u0628\u0627\u0644\u0634\u0631\u0627\u0626\u062D \u0639\u0646\u062F\u0645\u0627 \u062A\u062D\u062F\u062F \u0639\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u062D\u0632\u0645\u0629 \u0630\u0644\u0643. \u064A\u064F\u0633\u062A\u0628\u0639\u062F \u0646\u0635 \u0627\u0644\u0634\u0631\u0627\u0626\u062D \u0648\u0627\u0644\u062A\u062E\u0637\u064A\u0637 \u0648\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0646\u0635\u064A\u061B \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629." } },
    { id: "pptx-extract-images", group: "documents", op: "pptxExtractImages", form: "none", accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation", files: 1, title: { en: "Extract images from PowerPoint PPTX", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0635\u0648\u0631 \u0645\u0646 PowerPoint PPTX" }, description: { en: "Collect embedded media from a PPTX into a ZIP with safe filenames and a source-part index. It extracts media files, not rendered slide screenshots. Local limits: 64 MiB input and 96 MiB extracted media.", ar: "\u0627\u062C\u0645\u0639 \u0627\u0644\u0648\u0633\u0627\u0626\u0637 \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0641\u064A PPTX \u062F\u0627\u062E\u0644 ZIP \u0628\u0623\u0633\u0645\u0627\u0621 \u0645\u0644\u0641\u0627\u062A \u0622\u0645\u0646\u0629 \u0648\u0641\u0647\u0631\u0633 \u0644\u0623\u062C\u0632\u0627\u0626\u0647\u0627 \u0627\u0644\u0645\u0635\u062F\u0631\u064A\u0629. \u064A\u0633\u062A\u062E\u0631\u062C \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0648\u0633\u0627\u0626\u0637 \u0644\u0627 \u0644\u0642\u0637\u0627\u062A \u0645\u0635\u0648\u0651\u0631\u0629 \u0644\u0644\u0634\u0631\u0627\u0626\u062D. \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062D\u0644\u064A\u0629: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064896 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0648\u0633\u0627\u0626\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C\u0629." } },
    { id: "docx-word-count", group: "documents", op: "docxWordCount", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Count words in a Word document", ar: "\u0639\u062F\u0651 \u0643\u0644\u0645\u0627\u062A \u0645\u0633\u062A\u0646\u062F Word" }, description: { en: "Count words, characters and non-empty paragraphs in DOCX text, and download a small report. It uses extracted text, not page layout; tables may contribute text and images are not counted. Word segmentation follows Unicode letter/number boundaries. Local processing.", ar: "\u0627\u062D\u0633\u0628 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0648\u0627\u0644\u0623\u062D\u0631\u0641 \u0648\u0627\u0644\u0641\u0642\u0631\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0641\u064A \u0646\u0635 DOCX \u0648\u0646\u0632\u0651\u0644 \u062A\u0642\u0631\u064A\u0631\u064B\u0627 \u0645\u0648\u062C\u0632\u064B\u0627. \u064A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C \u0644\u0627 \u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0635\u0641\u062D\u0627\u062A\u061B \u0648\u0642\u062F \u064A\u0633\u0627\u0647\u0645 \u0646\u0635 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0648\u0644\u0627 \u062A\u064F\u062D\u062A\u0633\u0628 \u0627\u0644\u0635\u0648\u0631. \u064A\u0639\u062A\u0645\u062F \u0641\u0635\u0644 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0639\u0644\u0649 \u062D\u062F\u0648\u062F \u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0641\u064A Unicode. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629." } },
    { id: "heic-to-pdf", group: "documents", op: "heicToPdf", form: "heicPdf", accept: ".heic,.heif,image/heic,image/heif", files: 1, title: { en: "HEIC/HEIF image to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 \u0635\u0648\u0631\u0629 HEIC/HEIF \u0625\u0644\u0649 PDF" }, description: { en: "Convert one HEIC/HEIF still image into a single-page PDF locally. Choose page resolution from 72\u2013600 DPI; the page keeps the decoded image aspect ratio. Limits: 100 MiB input, 20,000 px per side, 40 MP decoded image and 64 MiB output. The PDF page contains an image, not OCR/searchable text; metadata and animation are not preserved.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u0629 \u062B\u0627\u0628\u062A\u0629 \u0648\u0627\u062D\u062F\u0629 \u0628\u0635\u064A\u063A\u0629 HEIC/HEIF \u0625\u0644\u0649 PDF \u0645\u0646 \u0635\u0641\u062D\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u062E\u062A\u0631 \u0627\u0644\u062F\u0642\u0629 \u0645\u0646 72 \u0625\u0644\u0649 600 DPI\u061B \u0648\u062A\u062D\u0627\u0641\u0638 \u0627\u0644\u0635\u0641\u062D\u0629 \u0639\u0644\u0649 \u0646\u0633\u0628\u0629 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0639\u062F \u0641\u0643 \u062A\u0631\u0645\u064A\u0632\u0647\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u064840 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0641\u0643\u0648\u0643\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C. \u062A\u062D\u062A\u0648\u064A \u0635\u0641\u062D\u0629 PDF \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0644\u0627 \u0639\u0644\u0649 \u0646\u0635 OCR \u0642\u0627\u0628\u0644 \u0644\u0644\u0628\u062D\u062B\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0623\u0648 \u0627\u0644\u062D\u0631\u0643\u0629." } },
    { id: "docx-to-html", group: "documents", op: "docxToHtml", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to HTML", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 HTML" }, description: { en: "Convert common DOCX headings, lists and tables to sanitized HTML. Images and link addresses are removed; visible link text remains.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0648\u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0641\u064A DOCX \u0625\u0644\u0649 HTML \u0645\u0646\u0642\u0651\u0649. \u062A\u064F\u0632\u0627\u0644 \u0627\u0644\u0635\u0648\u0631 \u0648\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0645\u0639 \u0628\u0642\u0627\u0621 \u0646\u0635\u0647\u0627." } },
    { id: "docx-to-markdown", group: "documents", op: "docxToMarkdown", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to Markdown", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 Markdown" }, description: { en: "Convert common DOCX paragraphs, headings, lists and table rows to basic Markdown. Images and link addresses are removed; table output may need editing.", ar: "\u062D\u0648\u0651\u0644 \u0641\u0642\u0631\u0627\u062A DOCX \u0648\u0639\u0646\u0627\u0648\u064A\u0646\u0647 \u0648\u0642\u0648\u0627\u0626\u0645\u0647 \u0648\u0635\u0641\u0648\u0641 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0625\u0644\u0649 Markdown \u0623\u0633\u0627\u0633\u064A. \u062A\u064F\u0632\u0627\u0644 \u0627\u0644\u0635\u0648\u0631 \u0648\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0642\u062F \u062A\u062D\u062A\u0627\u062C \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644." } },
    { id: "docx-to-pdf", group: "documents", op: "docxToPdf", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Word DOCX to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 Word DOCX \u0625\u0644\u0649 PDF" }, description: { en: "Render DOCX text and basic structure to PDF locally. Images and link addresses are removed; text may not be selectable or searchable. Rendered height is limited to 12,000 CSS pixels; content wider than the page is rejected.", ar: "\u062D\u0648\u0651\u0644 \u0646\u0635 DOCX \u0648\u0628\u0646\u064A\u062A\u0647 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0625\u0644\u0649 PDF \u0645\u062D\u0644\u064A\u064B\u0627. \u062A\u064F\u0632\u0627\u0644 \u0627\u0644\u0635\u0648\u0631 \u0648\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0631\u0648\u0627\u0628\u0637\u060C \u0648\u0642\u062F \u0644\u0627 \u064A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0623\u0648 \u0627\u0644\u0628\u062D\u062B. \u062D\u062F \u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0639\u0631\u0636 12000 \u0628\u0643\u0633\u0644 CSS\u061B \u064A\u064F\u0631\u0641\u0636 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0623\u0639\u0631\u0636 \u0645\u0646 \u0627\u0644\u0635\u0641\u062D\u0629." } },
    { id: "pdf-to-docx", group: "documents", op: "pdfToDocx", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "PDF text to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 \u0646\u0635 PDF \u0625\u0644\u0649 Word DOCX" }, description: { en: "Extract selectable PDF text and place it into an editable Word document.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0645\u0646 PDF \u0648\u0636\u0639\u0647 \u0641\u064A \u0645\u0633\u062A\u0646\u062F Word \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0631\u064A\u0631." } },
    { id: "text-to-docx", group: "documents", op: "textToDocx", form: "textInput", accept: "", files: 0, title: { en: "Text to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 Word DOCX" }, description: { en: "Turn pasted plain text into a downloadable Word document with paragraphs.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0644\u0635\u0642 \u0625\u0644\u0649 \u0645\u0633\u062A\u0646\u062F Word \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0646\u0632\u064A\u0644 \u0645\u0639 \u0641\u0642\u0631\u0627\u062A \u0645\u0631\u062A\u0628\u0629." } },
    { id: "markdown-to-docx", group: "documents", op: "markdownToDocx", form: "textInput", accept: "", files: 0, title: { en: "Markdown to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 Markdown \u0625\u0644\u0649 Word DOCX" }, description: { en: "Convert Markdown headings, lists, and paragraphs into an editable DOCX file.", ar: "\u062D\u0648\u0651\u0644 \u0639\u0646\u0627\u0648\u064A\u0646 Markdown \u0648\u0642\u0648\u0627\u0626\u0645\u0647 \u0648\u0641\u0642\u0631\u0627\u062A\u0647 \u0625\u0644\u0649 \u0645\u0644\u0641 DOCX \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0631\u064A\u0631." } },
    { id: "html-to-docx", group: "documents", op: "htmlToDocx", form: "textInput", accept: "", files: 0, title: { en: "HTML to Word DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 HTML \u0625\u0644\u0649 Word DOCX" }, description: { en: "Convert sanitized HTML to DOCX paragraphs and headings; table cells are flattened into text rows. Images, link addresses and most inline styling are removed.", ar: "\u062D\u0648\u0651\u0644 HTML \u0627\u0644\u0645\u0646\u0642\u0651\u0649 \u0625\u0644\u0649 \u0641\u0642\u0631\u0627\u062A \u0648\u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u064A DOCX\u061B \u062A\u064F\u062D\u0648\u0651\u0644 \u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u062C\u062F\u0648\u0644 \u0625\u0644\u0649 \u0635\u0641\u0648\u0641 \u0646\u0635\u064A\u0629. \u062A\u064F\u0632\u0627\u0644 \u0627\u0644\u0635\u0648\u0631 \u0648\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0645\u0639\u0638\u0645 \u0627\u0644\u062A\u0646\u0633\u064A\u0642\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u0633\u0637\u0648\u0631." } },
    { id: "text-to-pdf", group: "documents", op: "textToPdf", form: "textInput", accept: "", files: 0, title: { en: "Text to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 PDF" }, description: { en: "Render up to 50,000 UTF-16 units locally into PDF, with a 12,000 CSS pixel rendered-height limit. Text may not remain selectable or searchable.", ar: "\u062D\u0648\u0651\u0644 \u062D\u062A\u0649 50000 \u0648\u062D\u062F\u0629 UTF-16 \u0645\u062D\u0644\u064A\u064B\u0627 \u0625\u0644\u0649 PDF \u0628\u062D\u062F \u0627\u0631\u062A\u0641\u0627\u0639 \u0639\u0631\u0636 12000 \u0628\u0643\u0633\u0644 CSS. \u0642\u062F \u0644\u0627 \u064A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0623\u0648 \u0627\u0644\u0628\u062D\u062B." } },
    { id: "markdown-to-pdf", group: "documents", op: "markdownToPdf", form: "textInput", accept: "", files: 0, title: { en: "Markdown to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 Markdown \u0625\u0644\u0649 PDF" }, description: { en: "Render up to 50,000 UTF-16 units of Markdown locally into a paginated PDF, with basic headings, lists, emphasis and inline code. Rendered height is limited to 12,000 CSS pixels; content wider than the page is rejected. Link text is retained without the address or a clickable link. No external resources are loaded; text may not remain selectable or searchable.", ar: "\u062D\u0648\u0651\u0644 \u062D\u062A\u0649 50000 \u0648\u062D\u062F\u0629 UTF-16 \u0645\u0646 Markdown \u0645\u062D\u0644\u064A\u064B\u0627 \u0625\u0644\u0649 PDF \u0645\u0642\u0633\u0645 \u0644\u0635\u0641\u062D\u0627\u062A\u060C \u0645\u0639 \u062F\u0639\u0645 \u0623\u0633\u0627\u0633\u064A \u0644\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0648\u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0648\u0627\u0644\u0634\u0641\u0631\u0629 \u0627\u0644\u0645\u0636\u0645\u0646\u0629. \u062D\u062F \u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0639\u0631\u0636 12000 \u0628\u0643\u0633\u0644 CSS\u061B \u0648\u064A\u064F\u0631\u0641\u0636 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0623\u0639\u0631\u0636 \u0645\u0646 \u0627\u0644\u0635\u0641\u062D\u0629. \u064A\u0628\u0642\u0649 \u0646\u0635 \u0627\u0644\u0631\u0627\u0628\u0637 \u062F\u0648\u0646 \u0639\u0646\u0648\u0627\u0646 \u0642\u0627\u0628\u0644 \u0644\u0644\u0646\u0642\u0631. \u0644\u0627 \u062A\u064F\u062D\u0645\u0651\u0644 \u0627\u0644\u0645\u0648\u0627\u0631\u062F \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0642\u062F \u0644\u0627 \u064A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0623\u0648 \u0627\u0644\u0628\u062D\u062B." } },
    { id: "html-to-pdf", group: "documents", op: "htmlToPdf", form: "textInput", accept: "", files: 0, title: { en: "HTML to PDF (sanitized)", ar: "\u062A\u062D\u0648\u064A\u0644 HTML \u0625\u0644\u0649 PDF (\u0645\u0646\u0642\u0651\u0649)" }, description: { en: "Render up to 50,000 UTF-16 units of HTML locally using a conservative set of text formatting tags, with a 12,000 CSS pixel rendered-height limit; content wider than the page is rejected. Attributes, CSS, active content, images and external resources are removed; link text remains without a clickable address. Text may not remain selectable or searchable.", ar: "\u062D\u0648\u0651\u0644 \u062D\u062A\u0649 50000 \u0648\u062D\u062F\u0629 UTF-16 \u0645\u0646 HTML \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u062D\u062F\u0648\u062F\u0629 \u0645\u0646 \u0648\u0633\u0648\u0645 \u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0646\u0635\u060C \u0628\u062D\u062F \u0627\u0631\u062A\u0641\u0627\u0639 \u0639\u0631\u0636 12000 \u0628\u0643\u0633\u0644 CSS\u061B \u0648\u064A\u064F\u0631\u0641\u0636 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0623\u0639\u0631\u0636 \u0645\u0646 \u0627\u0644\u0635\u0641\u062D\u0629. \u062A\u064F\u0632\u0627\u0644 \u0627\u0644\u0633\u0645\u0627\u062A \u0648CSS \u0648\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0646\u0634\u0637\u0629 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0645\u0648\u0627\u0631\u062F \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629\u060C \u0648\u064A\u0628\u0642\u0649 \u0646\u0635 \u0627\u0644\u0631\u0627\u0628\u0637 \u062F\u0648\u0646 \u0639\u0646\u0648\u0627\u0646 \u0642\u0627\u0628\u0644 \u0644\u0644\u0646\u0642\u0631. \u0642\u062F \u0644\u0627 \u064A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0623\u0648 \u0627\u0644\u0628\u062D\u062B." } },
    { id: "csv-to-docx-table", group: "documents", op: "csvToDocxTable", form: "none", accept: ".csv,text/csv,.tsv,text/tab-separated-values", files: 1, title: { en: "CSV to Word table", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Word" }, description: { en: "Convert a CSV or TSV file into a formatted table inside a DOCX document.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641 CSV \u0623\u0648 TSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 \u0645\u0646\u0633\u0642 \u062F\u0627\u062E\u0644 \u0645\u0633\u062A\u0646\u062F DOCX." } },
    { id: "xlsx-to-csv", group: "spreadsheets", op: "xlsxToCsv", form: "sheetName", accept: ".xlsx,.xls,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", files: 1, title: { en: "Excel to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 CSV" }, description: { en: "Export a selected Excel worksheet to a standards-safe CSV file.", ar: "\u0635\u062F\u0651\u0631 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0645\u0646 Excel \u0625\u0644\u0649 \u0645\u0644\u0641 CSV \u0645\u062A\u0648\u0627\u0641\u0642 \u0645\u0639 \u0627\u0644\u0645\u0639\u0627\u064A\u064A\u0631." } },
    { id: "xlsx-to-json", group: "spreadsheets", op: "xlsxToJson", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to JSON", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 JSON" }, description: { en: "Convert an Excel worksheet into JSON records using its first row as column names.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 Excel \u0625\u0644\u0649 \u0633\u062C\u0644\u0627\u062A JSON \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0643\u0623\u0633\u0645\u0627\u0621 \u0644\u0644\u0623\u0639\u0645\u062F\u0629." } },
    { id: "xlsx-to-html", group: "spreadsheets", op: "xlsxToHtml", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to HTML table", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML" }, description: { en: "Turn a worksheet into a clean HTML table that you can reuse on a website.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML \u0648\u0627\u0636\u062D \u064A\u0645\u0643\u0646 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647 \u0641\u064A \u0645\u0648\u0642\u0639\u0643." } },
    { id: "xlsx-to-markdown", group: "spreadsheets", op: "xlsxToMarkdown", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to Markdown table", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown" }, description: { en: "Convert worksheet rows into a Markdown table for documentation and repositories.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u0648\u0641 \u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown \u0644\u0644\u062A\u0648\u062B\u064A\u0642 \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u062F\u0639\u0627\u062A." } },
    { id: "xlsx-to-tsv", group: "spreadsheets", op: "xlsxToTsv", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to TSV", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 TSV" }, description: { en: "Export a worksheet as tab-separated values for databases and data pipelines.", ar: "\u0635\u062F\u0651\u0631 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0628\u0635\u064A\u063A\u0629 \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u062C\u062F\u0648\u0644\u0629 \u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0645\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A." } },
    { id: "xlsx-to-jsonl", group: "spreadsheets", op: "xlsxToJsonl", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to JSONL", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 JSONL" }, description: { en: "Convert one worksheet into one JSON object per row, with unique field names and bounded local processing. Cell values are exported as displayed text.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0625\u0644\u0649 \u0643\u0627\u0626\u0646 JSON \u0644\u0643\u0644 \u0635\u0641\u060C \u0645\u0639 \u0623\u0633\u0645\u0627\u0621 \u062D\u0642\u0648\u0644 \u0641\u0631\u064A\u062F\u0629 \u0648\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0645\u062D\u062F\u0648\u062F\u0629. \u062A\u064F\u0635\u062F\u0651\u0631 \u0642\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0643\u0646\u0635\u0648\u0635 \u0645\u0639\u0631\u0648\u0636\u0629." } },
    { id: "xlsx-to-sql", group: "spreadsheets", op: "xlsxToSql", form: "sqlTableName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel to SQL table and inserts", ar: "\u062A\u062D\u0648\u064A\u0644 Excel \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 \u0648\u0623\u0648\u0627\u0645\u0631 SQL" }, description: { en: "Generate a CREATE TABLE statement and INSERT statements from one worksheet. Identifiers are quoted, values are escaped text, and blank cells become NULL; formulas are not evaluated.", ar: "\u0623\u0646\u0634\u0626 \u0623\u0645\u0631 CREATE TABLE \u0648\u0623\u0648\u0627\u0645\u0631 INSERT \u0645\u0646 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644. \u062A\u064F\u0642\u062A\u0628\u0633 \u0627\u0644\u0645\u0639\u0631\u0651\u0641\u0627\u062A \u0648\u062A\u064F\u0647\u064E\u0631\u0651\u064E\u0628 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0635\u064A\u0629 \u0648\u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0625\u0644\u0649 NULL\u061B \u0648\u0644\u0627 \u062A\u064F\u0646\u0641\u0651\u0630 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A." } },
    { id: "xlsx-export-all-sheets-csv", group: "spreadsheets", op: "xlsxAllSheetsToCsv", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Export all Excel sheets to CSV", ar: "\u062A\u0635\u062F\u064A\u0631 \u0643\u0644 \u0623\u0648\u0631\u0627\u0642 Excel \u0625\u0644\u0649 CSV" }, description: { en: "Export each non-empty worksheet as a separately named CSV file in one ZIP. Formula-like values are prefixed to reduce spreadsheet formula injection risk.", ar: "\u0635\u062F\u0651\u0631 \u0643\u0644 \u0648\u0631\u0642\u0629 \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629 \u0643\u0645\u0644\u0641 CSV \u0645\u0633\u062A\u0642\u0644 \u0627\u0644\u0627\u0633\u0645 \u062F\u0627\u062E\u0644 ZIP \u0648\u0627\u062D\u062F. \u062A\u064F\u0636\u0627\u0641 \u0628\u0627\u062F\u0626\u0629 \u0644\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0644\u062A\u0642\u0644\u064A\u0644 \u062E\u0637\u0631 \u062D\u0642\u0646 \u0627\u0644\u0635\u064A\u063A \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644." } },
    { id: "xlsx-deduplicate-rows", group: "spreadsheets", op: "xlsxDeduplicateRows", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Remove duplicate Excel rows", ar: "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u0645\u0646 Excel" }, description: { en: "Keep the first row with each exact set of displayed cell values and rebuild a clean one-sheet workbook. Formatting, formulas and other worksheets are not preserved.", ar: "\u0627\u062D\u062A\u0641\u0638 \u0628\u0623\u0648\u0644 \u0635\u0641 \u0644\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u062A\u0645\u0627\u0645\u064B\u0627 \u0645\u0646 \u0642\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0648\u0623\u0639\u062F \u0628\u0646\u0627\u0621 \u0645\u0635\u0646\u0641 \u0628\u0648\u0631\u0642\u0629 \u0648\u0627\u062D\u062F\u0629. \u0644\u0627 \u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0623\u0648 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0623\u0648 \u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0623\u062E\u0631\u0649." } },
    { id: "xlsx-clean-empty-rows", group: "spreadsheets", op: "xlsxCleanRows", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Remove empty Excel rows", ar: "\u062D\u0630\u0641 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0645\u0646 Excel" }, description: { en: "Remove fully blank rows and columns from a worksheet and save a clean workbook.", ar: "\u0627\u062D\u0630\u0641 \u0627\u0644\u0635\u0641\u0648\u0641 \u0648\u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0645\u0646 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0648\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0635\u0646\u0641 \u0627\u0644\u0645\u0646\u0642\u062D." } },
    { id: "xlsx-merge-sheets", group: "spreadsheets", op: "xlsxMergeSheets", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Merge Excel worksheets", ar: "\u062F\u0645\u062C \u0623\u0648\u0631\u0627\u0642 Excel" }, description: { en: "Combine all worksheets into one sheet, adding a source-sheet column to each row.", ar: "\u0627\u062F\u0645\u062C \u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0639\u0645\u0644 \u0641\u064A \u0648\u0631\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u0639\u0645\u0648\u062F \u064A\u0648\u0636\u062D \u0627\u0633\u0645 \u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629." } },
    { id: "xlsx-split-sheets", group: "spreadsheets", op: "xlsxSplitSheets", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Split Excel workbook sheets", ar: "\u0641\u0635\u0644 \u0623\u0648\u0631\u0627\u0642 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Export each worksheet as its own workbook and download all results in a ZIP file.", ar: "\u0635\u062F\u0651\u0631 \u0643\u0644 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0641\u064A \u0645\u0635\u0646\u0641 \u0645\u0633\u062A\u0642\u0644 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0645\u062C\u0645\u0639\u0629 \u0641\u064A \u0645\u0644\u0641 ZIP." } },
    { id: "xlsx-to-pdf", group: "spreadsheets", op: "xlsxToPdf", form: "sheetName", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel worksheet to PDF", ar: "\u062A\u062D\u0648\u064A\u0644 \u0648\u0631\u0642\u0629 Excel \u0625\u0644\u0649 PDF" }, description: { en: "Render a worksheet as a paginated PDF table suitable for printing and sharing.", ar: "\u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0625\u0644\u0649 PDF \u0645\u0642\u0633\u0645 \u0644\u0635\u0641\u062D\u0627\u062A \u0648\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0637\u0628\u0627\u0639\u0629 \u0648\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629." } },
    { id: "xlsx-sheet-inventory", group: "spreadsheets", op: "xlsxSheetInventory", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Excel workbook sheet inventory", ar: "\u062C\u0631\u062F \u0623\u0648\u0631\u0627\u0642 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Create a CSV report of every worksheet\u2019s visibility, used range, dimensions, stored cells, formulas and merged ranges without evaluating formulas.", ar: "\u0623\u0646\u0634\u0626 \u062A\u0642\u0631\u064A\u0631 CSV \u0628\u062D\u0627\u0644\u0629 \u0638\u0647\u0648\u0631 \u0643\u0644 \u0648\u0631\u0642\u0629 \u0648\u0646\u0637\u0627\u0642\u0647\u0627 \u0648\u0623\u0628\u0639\u0627\u062F\u0647\u0627 \u0648\u062E\u0644\u0627\u064A\u0627\u0647\u0627 \u0627\u0644\u0645\u062E\u0632\u0646\u0629 \u0648\u0645\u0639\u0627\u062F\u0644\u0627\u062A\u0647\u0627 \u0648\u0646\u0637\u0627\u0642\u0627\u062A\u0647\u0627 \u0627\u0644\u0645\u062F\u0645\u062C\u0629 \u062F\u0648\u0646 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A." } },
    { id: "xlsx-formula-audit", group: "spreadsheets", op: "xlsxFormulaAudit", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Audit Excel formulas", ar: "\u0641\u062D\u0635 \u0645\u0639\u0627\u062F\u0644\u0627\u062A Excel" }, description: { en: "List each stored formula with its worksheet, cell address and cached value. Formulas are reported, not evaluated.", ar: "\u0627\u0639\u0631\u0636 \u0643\u0644 \u0645\u0639\u0627\u062F\u0644\u0629 \u0645\u062E\u0632\u0646\u0629 \u0645\u0639 \u0627\u0633\u0645 \u0627\u0644\u0648\u0631\u0642\u0629 \u0648\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062E\u0644\u064A\u0629 \u0648\u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u062E\u0632\u0646\u0629. \u062A\u064F\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u062F\u0648\u0646 \u062A\u0646\u0641\u064A\u0630\u0647\u0627." } },
    { id: "xlsx-hyperlink-audit", group: "spreadsheets", op: "xlsxHyperlinkAudit", form: "none", accept: ".xlsx,.xls,.xlsm", files: 1, title: { en: "Audit Excel hyperlinks", ar: "\u0641\u062D\u0635 \u0631\u0648\u0627\u0628\u0637 Excel" }, description: { en: "Export stored worksheet hyperlinks, cell labels, targets and tooltips as a CSV report; links are not opened.", ar: "\u0635\u062F\u0651\u0631 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0645\u062E\u0632\u0646\u0629 \u0641\u064A \u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0639\u0645\u0644 \u0648\u062A\u0633\u0645\u064A\u0627\u062A\u0647\u0627 \u0648\u0639\u0646\u0627\u0648\u064A\u0646\u0647\u0627 \u0648\u062A\u0644\u0645\u064A\u062D\u0627\u062A\u0647\u0627 \u0625\u0644\u0649 \u062A\u0642\u0631\u064A\u0631 CSV \u062F\u0648\u0646 \u0641\u062A\u062D \u0627\u0644\u0631\u0648\u0627\u0628\u0637." } },
    { id: "csv-to-xlsx", group: "spreadsheets", op: "csvToXlsx", form: "none", accept: ".csv,text/csv", files: 1, title: { en: "CSV to Excel workbook", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Import a CSV file into an editable XLSX workbook with text and numeric values.", ar: "\u0627\u0633\u062A\u0648\u0631\u062F \u0645\u0644\u0641 CSV \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 XLSX \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0631\u064A\u0631 \u0645\u0639 \u062F\u0639\u0645 \u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645." } },
    { id: "json-to-xlsx", group: "spreadsheets", op: "jsonToXlsx", form: "textInput", accept: "", files: 0, title: { en: "JSON to Excel workbook", ar: "\u062A\u062D\u0648\u064A\u0644 JSON \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Paste an array of JSON records and convert its fields into Excel columns.", ar: "\u0627\u0644\u0635\u0642 \u0645\u0635\u0641\u0648\u0641\u0629 \u0633\u062C\u0644\u0627\u062A JSON \u0648\u062D\u0648\u0651\u0644 \u062D\u0642\u0648\u0644\u0647\u0627 \u0625\u0644\u0649 \u0623\u0639\u0645\u062F\u0629 Excel." } },
    { id: "tsv-to-xlsx", group: "spreadsheets", op: "tsvToXlsx", form: "none", accept: ".tsv,.txt,text/tab-separated-values", files: 1, title: { en: "TSV to Excel workbook", ar: "\u062A\u062D\u0648\u064A\u0644 TSV \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Convert a tab-separated file into an XLSX workbook while keeping cell boundaries.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641\u064B\u0627 \u0645\u0641\u0635\u0648\u0644\u064B\u0627 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u062C\u062F\u0648\u0644\u0629 \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 XLSX \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u062D\u062F\u0648\u062F \u0627\u0644\u062E\u0644\u0627\u064A\u0627." } },
    { id: "jsonl-to-xlsx", group: "spreadsheets", op: "jsonlToXlsx", form: "none", accept: ".jsonl,.ndjson,application/x-ndjson,text/plain", files: 1, title: { en: "JSONL to Excel workbook", ar: "\u062A\u062D\u0648\u064A\u0644 JSONL \u0625\u0644\u0649 \u0645\u0635\u0646\u0641 Excel" }, description: { en: "Convert JSONL object records into an editable worksheet using the union of fields in first-seen order. Formula-like strings are prefixed before writing.", ar: "\u062D\u0648\u0651\u0644 \u0633\u062C\u0644\u0627\u062A \u0643\u0627\u0626\u0646\u0627\u062A JSONL \u0625\u0644\u0649 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062D\u0631\u064A\u0631 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u062A\u062D\u0627\u062F \u0627\u0644\u062D\u0642\u0648\u0644 \u0628\u062A\u0631\u062A\u064A\u0628 \u0638\u0647\u0648\u0631\u0647\u0627. \u062A\u064F\u0636\u0627\u0641 \u0628\u0627\u062F\u0626\u0629 \u0644\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0642\u0628\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629." } },
    { id: "csv-to-json-file", group: "spreadsheets", op: "csvToJsonFile", form: "none", accept: ".csv,text/csv", files: 1, title: { en: "CSV to JSON file", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u0645\u0644\u0641 JSON" }, description: { en: "Convert a CSV file with a header row into a downloadable array of JSON records.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0644\u0641 CSV \u0630\u064A \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646 \u0625\u0644\u0649 \u0645\u0635\u0641\u0648\u0641\u0629 \u0633\u062C\u0644\u0627\u062A JSON \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0646\u0632\u064A\u0644." } },
    { id: "csv-merge-files", group: "spreadsheets", op: "csvMerge", form: "none", accept: ".csv,text/csv", files: 2, title: { en: "Merge CSV files", ar: "\u062F\u0645\u062C \u0645\u0644\u0641\u0627\u062A CSV" }, description: { en: "Combine CSV files that share column headings and keep one header row.", ar: "\u0627\u062F\u0645\u062C \u0645\u0644\u0641\u0627\u062A CSV \u0630\u0627\u062A \u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629 \u0645\u0639 \u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u062D\u062F." } },
    { id: "csv-diff-by-key", group: "spreadsheets", op: "csvDiffByKey", form: "csvKey", accept: ".csv,text/csv,.tsv,text/tab-separated-values", files: 2, title: { en: "Compare two CSV files by key", ar: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0645\u0644\u0641\u064A CSV \u062D\u0633\u0628 \u0627\u0644\u0645\u0641\u062A\u0627\u062D" }, description: { en: "Match rows by a unique key and export added, removed and changed records with before/after values.", ar: "\u0637\u0627\u0628\u0642 \u0627\u0644\u0635\u0641\u0648\u0641 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u0641\u062A\u0627\u062D \u0641\u0631\u064A\u062F \u0648\u0635\u062F\u0651\u0631 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u0636\u0627\u0641\u0629 \u0648\u0627\u0644\u0645\u062D\u0630\u0648\u0641\u0629 \u0648\u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0629 \u0645\u0639 \u0627\u0644\u0642\u064A\u0645 \u0642\u0628\u0644 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0648\u0628\u0639\u062F\u0647." } },
    { id: "csv-join-by-key", group: "spreadsheets", op: "csvJoinByKey", form: "csvJoin", accept: ".csv,text/csv,.tsv,text/tab-separated-values", files: 2, title: { en: "Join CSV files by key", ar: "\u0631\u0628\u0637 \u0645\u0644\u0641\u064A CSV \u062D\u0633\u0628 \u0627\u0644\u0645\u0641\u062A\u0627\u062D" }, description: { en: "Join two tables using selected key columns and choose inner, left or full matching; duplicate keys create all matching pairs.", ar: "\u0627\u0631\u0628\u0637 \u062C\u062F\u0648\u0644\u064A\u0646 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0639\u0645\u0648\u062F\u064A \u0645\u0641\u062A\u0627\u062D \u062A\u062E\u062A\u0627\u0631\u0647\u0645\u0627 \u0648\u062D\u062F\u062F \u0627\u0644\u0631\u0628\u0637 \u0627\u0644\u062F\u0627\u062E\u0644\u064A \u0623\u0648 \u0627\u0644\u0623\u064A\u0633\u0631 \u0623\u0648 \u0627\u0644\u0643\u0627\u0645\u0644\u061B \u0648\u062A\u0646\u062A\u062C \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u0643\u0644 \u0627\u0644\u0623\u0632\u0648\u0627\u062C \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629." } },
    { id: "csv-split-rows", group: "spreadsheets", op: "csvSplit", form: "splitRows", accept: ".csv,text/csv", files: 1, title: { en: "Split a large CSV by rows", ar: "\u062A\u0642\u0633\u064A\u0645 CSV \u0643\u0628\u064A\u0631 \u062D\u0633\u0628 \u0627\u0644\u0635\u0641\u0648\u0641" }, description: { en: "Split a CSV into smaller numbered files while repeating the header in each part.", ar: "\u0642\u0633\u0651\u0645 CSV \u0625\u0644\u0649 \u0645\u0644\u0641\u0627\u062A \u0623\u0635\u063A\u0631 \u0645\u0631\u0642\u0645\u0629 \u0645\u0639 \u062A\u0643\u0631\u0627\u0631 \u0635\u0641 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u064A \u0643\u0644 \u062C\u0632\u0621." } },
    { id: "csv-to-html", group: "spreadsheets", op: "csvToHtml", form: "none", accept: ".csv,text/csv,.tsv,.txt", files: 1, title: { en: "CSV to HTML table", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML" }, description: { en: "Convert delimited data into an accessible HTML table with escaped cell content.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0641\u0635\u0648\u0644\u0629 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 HTML \u0642\u0627\u0628\u0644 \u0644\u0644\u0648\u0635\u0648\u0644 \u0645\u0639 \u062A\u0647\u0631\u064A\u0628 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u062E\u0644\u0627\u064A\u0627." } },
    { id: "csv-to-markdown-table", group: "spreadsheets", op: "delimitedToMarkdown", form: "none", accept: ".csv,text/csv", files: 1, title: { en: "CSV to Markdown table", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown" }, description: { en: "Convert CSV rows into a Markdown table using the first row as headers. Pipe characters and HTML-sensitive text are escaped; multiline cells are flattened. Local limits: 16 MiB and 5,000 rows.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u0648\u0641 CSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0643\u0639\u0646\u0627\u0648\u064A\u0646. \u062A\u064F\u0639\u0627\u0644\u062C \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0623\u0646\u0628\u0648\u0628 \u0648\u0627\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u062D\u0633\u0627\u0633\u0629 \u0644\u0640HTML \u0648\u062A\u064F\u0633\u0637\u0651\u062D \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0645\u062A\u0639\u062F\u062F\u0629 \u0627\u0644\u0623\u0633\u0637\u0631. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 16 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u06485000 \u0635\u0641." } },
    { id: "tsv-to-markdown-table", group: "spreadsheets", op: "delimitedToMarkdown", form: "none", accept: ".tsv,text/tab-separated-values", files: 1, title: { en: "TSV to Markdown table", ar: "\u062A\u062D\u0648\u064A\u0644 TSV \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown" }, description: { en: "Convert tab-separated rows into a Markdown table using the first row as headers. Pipe characters and HTML-sensitive text are escaped; multiline cells are flattened. Local limits: 16 MiB and 5,000 rows.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062C\u062F\u0648\u0644\u0629 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 Markdown \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0643\u0639\u0646\u0627\u0648\u064A\u0646. \u062A\u064F\u0639\u0627\u0644\u062C \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0623\u0646\u0628\u0648\u0628 \u0648\u0627\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u062D\u0633\u0627\u0633\u0629 \u0644\u0640HTML \u0648\u062A\u064F\u0633\u0637\u0651\u062D \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0645\u062A\u0639\u062F\u062F\u0629 \u0627\u0644\u0623\u0633\u0637\u0631. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 16 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u06485000 \u0635\u0641." } },
    { id: "markdown-table-to-csv", group: "spreadsheets", op: "markdownTableToCsv", form: "none", accept: ".md,.markdown,text/markdown,text/plain", files: 1, title: { en: "Markdown table to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 \u062C\u062F\u0648\u0644 Markdown \u0625\u0644\u0649 CSV" }, description: { en: "Convert the first simple Markdown pipe table with a header and separator row to CSV. Inline formatting remains literal; formula-like values are prefixed to reduce spreadsheet formula injection risk. Local limits: 16 MiB and 5,000 rows.", ar: "\u062D\u0648\u0651\u0644 \u0623\u0648\u0644 \u062C\u062F\u0648\u0644 Markdown \u0628\u0633\u064A\u0637 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628 \u0648\u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0641\u0627\u0635\u0644 \u0625\u0644\u0649 CSV. \u064A\u0628\u0642\u0649 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u062F\u0627\u062E\u0644 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0646\u0635\u064B\u0627 \u0643\u0645\u0627 \u0647\u0648\u061B \u0648\u062A\u064F\u0636\u0627\u0641 \u0628\u0627\u062F\u0626\u0629 \u0644\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0644\u062A\u0642\u0644\u064A\u0644 \u062E\u0637\u0631 \u062A\u0634\u063A\u064A\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 16 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u06485000 \u0635\u0641." } },
    { id: "markdown-table-to-tsv", group: "spreadsheets", op: "markdownTableToTsv", form: "none", accept: ".md,.markdown,text/markdown,text/plain", files: 1, title: { en: "Markdown table to TSV", ar: "\u062A\u062D\u0648\u064A\u0644 \u062C\u062F\u0648\u0644 Markdown \u0625\u0644\u0649 TSV" }, description: { en: "Convert the first simple Markdown pipe table with a header and separator row to tab-separated values. Inline formatting remains literal; formula-like values are prefixed to reduce spreadsheet formula injection risk. Local limits: 16 MiB and 5,000 rows.", ar: "\u062D\u0648\u0651\u0644 \u0623\u0648\u0644 \u062C\u062F\u0648\u0644 Markdown \u0628\u0633\u064A\u0637 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628 \u0648\u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0641\u0627\u0635\u0644 \u0625\u0644\u0649 \u0642\u064A\u0645 \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062C\u062F\u0648\u0644\u0629. \u064A\u0628\u0642\u0649 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u062F\u0627\u062E\u0644 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0646\u0635\u064B\u0627 \u0643\u0645\u0627 \u0647\u0648\u061B \u0648\u062A\u064F\u0636\u0627\u0641 \u0628\u0627\u062F\u0626\u0629 \u0644\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0644\u062A\u0642\u0644\u064A\u0644 \u062E\u0637\u0631 \u062A\u0634\u063A\u064A\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 16 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u06485000 \u0635\u0641." } },
    { id: "csv-to-xml", group: "spreadsheets", op: "csvToXml", form: "none", accept: ".csv,text/csv", files: 1, title: { en: "CSV to XML", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0625\u0644\u0649 XML" }, description: { en: "Turn CSV records into well-formed XML using the header row as element names.", ar: "\u062D\u0648\u0651\u0644 \u0633\u062C\u0644\u0627\u062A CSV \u0625\u0644\u0649 XML \u0635\u0627\u0644\u062D \u0645\u0639 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0635\u0641 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0643\u0623\u0633\u0645\u0627\u0621 \u0644\u0644\u0639\u0646\u0627\u0635\u0631." } },
    { id: "xml-to-csv", group: "spreadsheets", op: "xmlToCsv", form: "none", accept: ".xml,text/xml,application/xml", files: 1, title: { en: "XML records to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 \u0633\u062C\u0644\u0627\u062A XML \u0625\u0644\u0649 CSV" }, description: { en: "Convert a simple XML list of repeated records into a CSV table.", ar: "\u062D\u0648\u0651\u0644 \u0642\u0627\u0626\u0645\u0629 XML \u0628\u0633\u064A\u0637\u0629 \u0645\u0646 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629 \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 CSV." } },
    { id: "csv-clean-rows", group: "spreadsheets", op: "csvClean", form: "none", accept: ".csv,text/csv,.tsv,.txt", files: 1, title: { en: "Clean and deduplicate CSV", ar: "\u062A\u0646\u0638\u064A\u0641 CSV \u0648\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u062A\u0643\u0631\u0627\u0631" }, description: { en: "Trim cell whitespace, remove blank rows, and optionally deduplicate identical records.", ar: "\u0646\u0638\u0651\u0641 \u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0648\u0627\u062D\u0630\u0641 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0648\u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629." } },
    { id: "csv-filter-sort", group: "spreadsheets", op: "csvFilterSort", form: "csvFilter", accept: ".csv,text/csv,.tsv,.txt", files: 1, title: { en: "Filter and sort CSV rows", ar: "\u062A\u0635\u0641\u064A\u0629 \u0648\u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u0648\u0641 CSV" }, description: { en: "Keep rows matching a column value and optionally sort the result by another column.", ar: "\u0627\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0642\u064A\u0645\u0629 \u0639\u0645\u0648\u062F\u060C \u0648\u0631\u062A\u0651\u0628 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u064B\u0627 \u062D\u0633\u0628 \u0639\u0645\u0648\u062F \u0622\u062E\u0631." } },
    { id: "image-webp-optimizer", group: "image-editing", op: "imageWebpOptimizer", form: "imageWebp", accept: "image/*", files: 1, title: { en: "Optimize an image as WebP", ar: "\u062A\u062D\u0633\u064A\u0646 \u0635\u0648\u0631\u0629 \u0628\u0635\u064A\u063A\u0629 WebP" }, description: { en: "Decode one image locally, resize it proportionally within optional limits, and export WebP. WebP may be larger than the original, and browser WebP/canvas support is required.", ar: "\u0641\u0643 \u062A\u0631\u0645\u064A\u0632 \u0635\u0648\u0631\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u062A\u063A\u064A\u064A\u0631 \u062D\u062C\u0645\u0647\u0627 \u062A\u0646\u0627\u0633\u0628\u064A\u064B\u0627 \u0636\u0645\u0646 \u062D\u062F\u0648\u062F \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u062B\u0645 \u062A\u0635\u062F\u064A\u0631\u0647\u0627 \u0628\u0635\u064A\u063A\u0629 WebP. \u0642\u062F \u064A\u0643\u0648\u0646 WebP \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0635\u0644\u064A\u060C \u0648\u064A\u0644\u0632\u0645 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0640WebP \u0648Canvas." } },
    { id: "image-to-png", group: "image-editing", op: "imageToPng", form: "none", accept: "image/*", files: 1, title: { en: "Convert an image to PNG", ar: "\u062A\u062D\u0648\u064A\u0644 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 PNG" }, description: { en: "Re-encode a supported image as PNG locally, retaining transparency when available. Animated input becomes a still image and source metadata is not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 \u0635\u0648\u0631\u0629 \u0645\u062F\u0639\u0648\u0645\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0635\u064A\u063A\u0629 PNG \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0639\u0646\u062F \u062A\u0648\u0641\u0631\u0647\u0627. \u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629 \u062B\u0627\u0628\u062A\u0629 \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "image-to-jpg", group: "image-editing", op: "imageToJpg", form: "imageQuality", accept: "image/*", files: 1, title: { en: "Convert an image to JPG", ar: "\u062A\u062D\u0648\u064A\u0644 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 JPG" }, description: { en: "Export a supported image as JPEG with adjustable quality and a white background for transparency. Animated input becomes a still image and source metadata is not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u0635\u062F\u0651\u0631 \u0635\u0648\u0631\u0629 \u0645\u062F\u0639\u0648\u0645\u0629 \u0628\u0635\u064A\u063A\u0629 JPEG \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u062C\u0648\u062F\u0629 \u0648\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u062E\u0644\u0641\u064A\u0629 \u0628\u064A\u0636\u0627\u0621 \u0644\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629 \u062B\u0627\u0628\u062A\u0629 \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "image-to-webp", group: "image-editing", op: "imageToWebp", form: "imageQuality", accept: "image/*", files: 1, title: { en: "Convert an image to WebP", ar: "\u062A\u062D\u0648\u064A\u0644 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 WebP" }, description: { en: "Re-encode a supported image as WebP with adjustable quality and transparency where supported. Browser WebP export is required; animated input becomes a still image and source metadata is not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 \u0635\u0648\u0631\u0629 \u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 WebP \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u062C\u0648\u062F\u0629 \u0648\u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0639\u0646\u062F \u062F\u0639\u0645\u0647\u0627. \u064A\u0644\u0632\u0645 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u062A\u0635\u062F\u064A\u0631 WebP\u061B \u0648\u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0625\u0644\u0649 \u062B\u0627\u0628\u062A\u0629 \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "jpg-to-png", group: "image-editing", op: "jpgToPng", form: "none", accept: "image/jpeg,.jpg,.jpeg", files: 1, title: { en: "Convert JPG to PNG", ar: "\u062A\u062D\u0648\u064A\u0644 JPG \u0625\u0644\u0649 PNG" }, description: { en: "Convert a JPEG image to PNG locally. The source is lossy, so PNG does not restore lost detail. Animated input and source metadata are not preserved; limits: 64 MiB, 20,000 px per side and 100 megapixels after decoding.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u0629 JPEG \u0625\u0644\u0649 PNG \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u0644\u0645\u0635\u062F\u0631 \u0645\u0636\u063A\u0648\u0637 \u0628\u0641\u0642\u062F\u060C \u0644\u0630\u0627 \u0644\u0627 \u064A\u0639\u064A\u062F PNG \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0641\u0642\u0648\u062F\u0629. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0648\u0635\u0641\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "png-to-jpg", group: "image-editing", op: "pngToJpg", form: "imageQuality", accept: "image/png,.png", files: 1, title: { en: "Convert PNG to JPG", ar: "\u062A\u062D\u0648\u064A\u0644 PNG \u0625\u0644\u0649 JPG" }, description: { en: "Convert PNG to JPEG with adjustable quality; transparent pixels are composited over white. Animated input and metadata are not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 PNG \u0625\u0644\u0649 JPEG \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u062C\u0648\u062F\u0629\u061B \u0648\u062A\u064F\u0639\u0631\u0636 \u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0628\u0643\u0633\u0644 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0641\u0648\u0642 \u062E\u0644\u0641\u064A\u0629 \u0628\u064A\u0636\u0627\u0621. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "jpg-to-webp", group: "image-editing", op: "jpgToWebp", form: "imageQuality", accept: "image/jpeg,.jpg,.jpeg", files: 1, title: { en: "Convert JPG to WebP", ar: "\u062A\u062D\u0648\u064A\u0644 JPG \u0625\u0644\u0649 WebP" }, description: { en: "Convert a JPEG image to WebP with adjustable quality using browser canvas. WebP export support is required; animation and metadata are not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u0629 JPEG \u0625\u0644\u0649 WebP \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u062C\u0648\u062F\u0629 \u0639\u0628\u0631 Canvas \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u064A\u0644\u0632\u0645 \u062F\u0639\u0645 \u062A\u0635\u062F\u064A\u0631 WebP\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "png-to-webp", group: "image-editing", op: "pngToWebp", form: "imageQuality", accept: "image/png,.png", files: 1, title: { en: "Convert PNG to WebP", ar: "\u062A\u062D\u0648\u064A\u0644 PNG \u0625\u0644\u0649 WebP" }, description: { en: "Convert PNG to WebP with adjustable quality and transparency where supported. Browser WebP export is required; animation and metadata are not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 PNG \u0625\u0644\u0649 WebP \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u062C\u0648\u062F\u0629 \u0648\u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0639\u0646\u062F \u062F\u0639\u0645\u0647\u0627. \u064A\u0644\u0632\u0645 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u062A\u0635\u062F\u064A\u0631 WebP\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "webp-to-jpg", group: "image-editing", op: "webpToJpg", form: "imageQuality", accept: "image/webp,.webp", files: 1, title: { en: "Convert WebP to JPG", ar: "\u062A\u062D\u0648\u064A\u0644 WebP \u0625\u0644\u0649 JPG" }, description: { en: "Convert a WebP image to JPEG with adjustable quality; transparent pixels are composited over white. Animated input and metadata are not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u0629 WebP \u0625\u0644\u0649 JPEG \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u062C\u0648\u062F\u0629\u061B \u0648\u062A\u064F\u0639\u0631\u0636 \u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0628\u0643\u0633\u0644 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0641\u0648\u0642 \u062E\u0644\u0641\u064A\u0629 \u0628\u064A\u0636\u0627\u0621. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "webp-to-png", group: "image-editing", op: "webpToPng", form: "none", accept: "image/webp,.webp", files: 1, title: { en: "Convert WebP to PNG", ar: "\u062A\u062D\u0648\u064A\u0644 WebP \u0625\u0644\u0649 PNG" }, description: { en: "Convert a WebP image to PNG locally, retaining transparency when available. Animated input and metadata are not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u0629 WebP \u0625\u0644\u0649 PNG \u0645\u062D\u0644\u064A\u064B\u0627 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0639\u0646\u062F \u062A\u0648\u0641\u0631\u0647\u0627. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "avif-to-jpg", group: "image-editing", op: "avifToJpg", form: "imageQuality", accept: "image/avif,.avif", files: 1, title: { en: "Convert AVIF to JPG", ar: "\u062A\u062D\u0648\u064A\u0644 AVIF \u0625\u0644\u0649 JPG" }, description: { en: "Convert AVIF to JPEG with adjustable quality and a white background for transparency. The browser must decode AVIF; animation and metadata are not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 AVIF \u0625\u0644\u0649 JPEG \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u062C\u0648\u062F\u0629 \u0648\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u062E\u0644\u0641\u064A\u0629 \u0628\u064A\u0636\u0627\u0621 \u0644\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u064A\u062C\u0628 \u0623\u0646 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0641\u0643 AVIF\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "avif-to-png", group: "image-editing", op: "avifToPng", form: "none", accept: "image/avif,.avif", files: 1, title: { en: "Convert AVIF to PNG", ar: "\u062A\u062D\u0648\u064A\u0644 AVIF \u0625\u0644\u0649 PNG" }, description: { en: "Re-encode AVIF as PNG locally, retaining transparency when supported. The browser must decode AVIF; animation and metadata are not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 AVIF \u0645\u062D\u0644\u064A\u064B\u0627 \u0625\u0644\u0649 PNG \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0639\u0646\u062F \u062F\u0639\u0645\u0647\u0627. \u064A\u062C\u0628 \u0623\u0646 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0641\u0643 AVIF\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "bmp-to-png", group: "image-editing", op: "bmpToPng", form: "none", accept: "image/bmp,.bmp", files: 1, title: { en: "Convert BMP to PNG", ar: "\u062A\u062D\u0648\u064A\u0644 BMP \u0625\u0644\u0649 PNG" }, description: { en: "Convert a BMP image to PNG in this browser. BMP decoding depends on browser support; source metadata is not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u0629 BMP \u0625\u0644\u0649 PNG \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u064A\u0639\u062A\u0645\u062F \u0641\u0643 BMP \u0639\u0644\u0649 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0644\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "gif-to-png", group: "image-editing", op: "gifToPng", form: "none", accept: "image/gif,.gif", files: 1, title: { en: "Convert GIF to PNG", ar: "\u062A\u062D\u0648\u064A\u0644 GIF \u0625\u0644\u0649 PNG" }, description: { en: "Export the browser-decoded frame of a GIF as PNG. Animated GIFs produce a still image rather than an animation; source metadata is not preserved. Limits: 64 MiB, 20,000 px per side, 100 megapixels after decoding, and 128 MiB output.", ar: "\u0635\u062F\u0651\u0631 \u0625\u0637\u0627\u0631 GIF \u0627\u0644\u0630\u064A \u064A\u0641\u0643\u0647 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0628\u0635\u064A\u063A\u0629 PNG. \u062A\u062A\u062D\u0648\u0644 \u0645\u0644\u0641\u0627\u062A GIF \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629 \u062B\u0627\u0628\u062A\u0629\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0644\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "image-to-ico", group: "image-editing", op: "imageToIco", form: "none", accept: "image/*", files: 1, title: { en: "Convert an image to ICO", ar: "\u062A\u062D\u0648\u064A\u0644 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 ICO" }, description: { en: "Create a 256 \xD7 256 PNG-backed ICO icon with transparent padding where needed. The file contains one modern PNG image entry, not a legacy multi-resolution BMP set. Limits: 64 MiB input, 20,000 px per side, and 100 megapixels after decoding; animation and metadata are not preserved.", ar: "\u0623\u0646\u0634\u0626 \u0623\u064A\u0642\u0648\u0646\u0629 ICO \u0628\u062D\u062C\u0645 256 \xD7 256 \u062A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 PNG \u0645\u0639 \u062D\u0648\u0627\u0641 \u0634\u0641\u0627\u0641\u0629 \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629. \u064A\u062D\u062A\u0648\u064A \u0627\u0644\u0645\u0644\u0641 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 PNG \u0648\u0627\u062D\u062F\u0629 \u062D\u062F\u064A\u062B\u0629 \u0648\u0644\u064A\u0633 \u0645\u062C\u0645\u0648\u0639\u0629 BMP \u0645\u062A\u0639\u062F\u062F\u0629 \u0627\u0644\u062F\u0642\u0629 \u0644\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0642\u062F\u064A\u0645\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629." } },
    { id: "image-dimensions", group: "image-editing", op: "imageDimensions", form: "none", accept: "image/*", files: 1, title: { en: "Inspect image dimensions", ar: "\u0641\u062D\u0635 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Read browser-decoded width, height, aspect ratio, megapixels, MIME type, and file size locally, then download a text report. Orientation metadata may affect decoded dimensions; animated frames are not inspected individually. Limit: 64 MiB input and 100 megapixels checked after decoding. The source is not re-encoded.", ar: "\u0627\u0642\u0631\u0623 \u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0644\u0635\u0648\u0631\u0629 \u0648\u0646\u0633\u0628\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0648\u0627\u0644\u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644\u0627\u062A \u0648\u0646\u0648\u0639 MIME \u0648\u062D\u062C\u0645 \u0627\u0644\u0645\u0644\u0641 \u0645\u062D\u0644\u064A\u064B\u0627 \u062B\u0645 \u0646\u0632\u0651\u0644 \u062A\u0642\u0631\u064A\u0631\u064B\u0627 \u0646\u0635\u064A\u064B\u0627. \u0642\u062F \u062A\u0624\u062B\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0639\u0644\u0649 \u0627\u0644\u0623\u0628\u0639\u0627\u062F\u060C \u0648\u0644\u0627 \u062A\u064F\u0641\u062D\u0635 \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u0646\u0641\u0631\u062F\u0629. \u0627\u0644\u062D\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u064A\u064F\u0641\u062D\u0635 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632. \u0644\u0627 \u064A\u064F\u0639\u0627\u062F \u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0645\u0635\u062F\u0631." } },
    { id: "image-crop", group: "image-editing", op: "imageCrop", form: "imageCrop", accept: "image/*", files: 1, title: { en: "Crop an image", ar: "\u0642\u0635 \u0635\u0648\u0631\u0629" }, description: { en: "Crop an image by pixel coordinates and download the selected region.", ar: "\u0627\u0642\u0635\u0635 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0627\u0644\u0628\u0643\u0633\u0644 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0645\u062D\u062F\u062F." } },
    { id: "image-circle-crop", group: "image-editing", op: "imageCircleCrop", form: "none", accept: "image/*", files: 1, title: { en: "Crop an image into a circle", ar: "\u0642\u0635 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0634\u0643\u0644 \u062F\u0627\u0626\u0631\u064A" }, description: { en: "Create a centered circular PNG from the shorter decoded image side. The transparent canvas and source alpha are preserved. Limits: 64 MiB input, 20,000 px per decoded side, and 100 megapixels after decoding; animation and metadata are not preserved.", ar: "\u0623\u0646\u0634\u0626 PNG \u062F\u0627\u0626\u0631\u064A\u064B\u0627 \u0645\u062A\u0645\u0631\u0643\u0632\u064B\u0627 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0623\u0642\u0635\u0631 \u0636\u0644\u0639 \u0645\u0641\u0643\u0648\u0643 \u0644\u0644\u0635\u0648\u0631\u0629. \u062A\u064F\u062D\u0641\u0638 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0648\u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0641\u0643\u0648\u0643\u060C \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629." } },
    { id: "image-compare", group: "image-editing", op: "imageCompare", form: "none", accept: "", files: 0, title: { en: "Compare two images pixel by pixel", ar: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0635\u0648\u0631\u062A\u064A\u0646 \u0628\u0643\u0633\u0644 \u0628\u0628\u0643\u0633\u0644" }, description: { en: "Compare two same-size images locally using browser-decoded Canvas RGBA pixels, including transparency, with an adjustable difference threshold. View statistics and download a PNG difference mask. Only the browser-decoded frame of animated images is compared. Limits: 32 MiB per file, 8,000 pixels per side and 8 million decoded pixels per image.", ar: "\u0642\u0627\u0631\u0646 \u0635\u0648\u0631\u062A\u064A\u0646 \u0645\u062A\u0633\u0627\u0648\u064A\u062A\u064E\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0628\u0643\u0633\u0644\u0627\u062A RGBA \u0627\u0644\u062A\u064A \u064A\u0641\u0643\u0647\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0639\u0644\u0649 Canvas\u060C \u0628\u0645\u0627 \u0641\u064A\u0647\u0627 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629\u060C \u0645\u0639 \u0639\u062A\u0628\u0629 \u0627\u062E\u062A\u0644\u0627\u0641 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0636\u0628\u0637. \u0627\u0639\u0631\u0636 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0648\u0646\u0632\u0651\u0644 \u0642\u0646\u0627\u0639 \u0627\u0644\u0627\u062E\u062A\u0644\u0627\u0641 \u0628\u0635\u064A\u063A\u0629 PNG. \u062A\u064F\u0642\u0627\u0631\u0646 \u0641\u0642\u0637 \u0635\u0648\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0641\u0643\u0648\u0643\u0629 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 32 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u06488,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u06488 \u0645\u0644\u0627\u064A\u064A\u0646 \u0628\u0643\u0633\u0644 \u0645\u0641\u0643\u0648\u0643 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629." } },
    { id: "image-batch-crop", group: "image-editing", op: "imageBatchCrop", form: "imageBatchCrop", accept: "image/*", files: 2, title: { en: "Crop multiple images to an aspect ratio", ar: "\u0642\u0635 \u0635\u0648\u0631 \u0645\u062A\u0639\u062F\u062F\u0629 \u0628\u0646\u0633\u0628\u0629 \u0623\u0628\u0639\u0627\u062F \u0645\u062D\u062F\u062F\u0629" }, description: { en: "Center-crop at least two images to a selected aspect ratio, rounded to whole pixels, and download transparent PNGs separately or as ZIP. Processing is local and sequential; metadata and animation are not preserved. Limits: 100 images, 64 MiB each and 128 MiB total input, 10,000 px per side and 40 megapixels per image after decoding; an estimated 256 MiB working-memory limit may be stricter. Each PNG and the total output are limited to 128 MiB.", ar: "\u0627\u0642\u0635\u0635 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u0648\u0633\u0637 \u0628\u0646\u0633\u0628\u0629 \u0623\u0628\u0639\u0627\u062F \u0645\u062D\u062F\u062F\u0629 \u0645\u0639 \u0627\u0644\u062A\u0642\u0631\u064A\u0628 \u0625\u0644\u0649 \u0628\u0643\u0633\u0644\u0627\u062A \u0635\u062D\u064A\u062D\u0629\u060C \u0648\u0646\u0632\u0651\u0644 PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647 \u0645\u0646\u0641\u0631\u062F\u064B\u0627 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0623\u0648 \u0627\u0644\u062D\u0631\u0643\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632\u061B \u0648\u0642\u062F \u064A\u0643\u0648\u0646 \u062D\u062F \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0642\u062F\u0651\u0631 256 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0623\u0643\u062B\u0631 \u062A\u0642\u064A\u064A\u062F\u064B\u0627. \u0627\u0644\u062D\u062F 128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 PNG \u0648\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u062E\u0631\u062C\u0627\u062A." } },
    { id: "image-rotate", group: "image-editing", op: "imageRotate", form: "imageRotate", accept: "image/*", files: 1, title: { en: "Rotate an image", ar: "\u062A\u062F\u0648\u064A\u0631 \u0635\u0648\u0631\u0629" }, description: { en: "Rotate an image by 90, 180, or 270 degrees without stretching it.", ar: "\u062F\u0648\u0651\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 90 \u0623\u0648 180 \u0623\u0648 270 \u062F\u0631\u062C\u0629 \u062F\u0648\u0646 \u062A\u0645\u062F\u064A\u062F\u0647\u0627." } },
    { id: "image-batch-rotate", group: "image-editing", op: "imageBatchRotate", form: "imageBatchRotate", accept: "image/*", files: 2, title: { en: "Rotate multiple images in one batch", ar: "\u062A\u062F\u0648\u064A\u0631 \u0639\u062F\u0629 \u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Rotate at least two images by 90, 180, or 270 degrees and download the PNG files individually or together as a ZIP. Processing is local and sequential; transparency is preserved, but animation and metadata are not. Limits: 100 images, 64 MiB per input and 128 MiB total input, 10,000 px per side and 40 megapixels per image after decoding; a 256 MiB estimated working-memory limit can be stricter. PNG output is limited to 128 MiB per file and in total.", ar: "\u062F\u0648\u0651\u0631 \u0635\u0648\u0631\u062A\u064A\u0646 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0628\u0632\u0627\u0648\u064A\u0629 90 \u0623\u0648 180 \u0623\u0648 270 \u062F\u0631\u062C\u0629\u060C \u0648\u0646\u0632\u0651\u0644 \u0645\u0644\u0641\u0627\u062A PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0645\u0639\u064B\u0627 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641 \u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632\u061B \u0648\u0642\u062F \u064A\u0643\u0648\u0646 \u062D\u062F \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0642\u062F\u0651\u0631\u0629 \u0627\u0644\u0628\u0627\u0644\u063A 256 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0623\u0643\u062B\u0631 \u062A\u0642\u064A\u064A\u062F\u064B\u0627. \u0627\u0644\u062D\u062F 128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 PNG \u0648\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u062E\u0631\u062C\u0627\u062A." } },
    { id: "image-batch-rotate-angle", group: "image-editing", op: "imageBatchRotateFree", form: "imageBatchRotateFree", accept: "image/*", files: 2, title: { en: "Rotate multiple images by any angle", ar: "\u062A\u062F\u0648\u064A\u0631 \u0639\u062F\u0629 \u0635\u0648\u0631 \u0628\u0623\u064A \u0632\u0627\u0648\u064A\u0629" }, description: { en: "Rotate at least two images by a whole-number angle from 0 to 359 degrees. The canvas expands to fit the rotated image, and PNG keeps transparent corners. Processed locally one at a time; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side and 40 megapixels per decoded source and output.", ar: "\u062F\u0648\u0651\u0631 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0628\u0632\u0627\u0648\u064A\u0629 \u0639\u062F\u062F \u0635\u062D\u064A\u062D \u0645\u0646 0 \u0625\u0644\u0649 359 \u062F\u0631\u062C\u0629. \u062A\u062A\u0633\u0639 \u0627\u0644\u0644\u0648\u062D\u0629 \u0644\u062A\u0646\u0627\u0633\u0628 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062F\u0648\u0631\u0629\u060C \u0648\u064A\u062D\u0627\u0641\u0638 PNG \u0639\u0644\u0649 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0632\u0648\u0627\u064A\u0627. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0635\u0648\u0631\u0629 \u062A\u0644\u0648 \u0627\u0644\u0623\u062E\u0631\u0649\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629 \u0648\u0646\u0627\u062A\u062C\u0629." } },
    { id: "image-batch-filter", group: "image-editing", op: "imageBatchFilter", form: "imageBatchFilter", accept: "image/*", files: 2, title: { en: "Apply grayscale, sepia, or invert to images in batch", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0623\u0648 \u0633\u064A\u0628\u064A\u0627 \u0623\u0648 \u0639\u0643\u0633 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0639\u0644\u0649 \u0635\u0648\u0631 \u0645\u062A\u0639\u062F\u062F\u0629" }, description: { en: "Apply adjustable grayscale, sepia, or color-invert filters to at least two images and download individual PNGs or a ZIP. Processing is local and sequential; transparency is retained, while animation and metadata are not. Limits: 100 images, 64 MiB each, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0637\u0628\u0651\u0642 \u062A\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0623\u0648 \u0633\u064A\u0628\u064A\u0627 \u0623\u0648 \u0639\u0643\u0633 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u0642\u0648\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0636\u0628\u0637 \u0639\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0646\u0632\u0651\u0644 \u0645\u0644\u0641\u0627\u062A PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-padding", group: "image-editing", op: "imageBatchPadding", form: "imageBatchPadding", accept: "image/*", files: 2, title: { en: "Add adjustable color padding to multiple images", ar: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0633\u0627\u062D\u0629 \u0645\u0644\u0648\u0646\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0636\u0628\u0637 \u062D\u0648\u0644 \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Expand at least two images by up to 500 pixels on every side, using a color you choose, and download PNG copies individually or as ZIP. Processing is local and sequential; decoded animation and metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side and 40 megapixels per decoded source and output.", ar: "\u0648\u0633\u0651\u0639 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0628\u0645\u0633\u0627\u062D\u0629 \u062A\u0635\u0644 \u0625\u0644\u0649 500 \u0628\u0643\u0633\u0644 \u062D\u0648\u0644 \u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u0648\u0627\u062E\u062A\u0631 \u0644\u0648\u0646\u0647\u0627\u060C \u062B\u0645 \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0627\u0644\u0645\u0641\u0643\u0648\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629 \u0648\u0646\u0627\u062A\u062C\u0629." } },
    { id: "image-batch-rounded-corners", group: "image-editing", op: "imageBatchRounded", form: "imageBatchRounded", accept: "image/*", files: 2, title: { en: "Round the corners of multiple images", ar: "\u062A\u062F\u0648\u064A\u0631 \u0632\u0648\u0627\u064A\u0627 \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Apply adjustable rounded corners to at least two images in a batch. Transparent PNG corners are preserved; download each image or all results as a ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0637\u0628\u0651\u0642 \u0632\u0648\u0627\u064A\u0627 \u0645\u0633\u062A\u062F\u064A\u0631\u0629 \u0628\u0646\u0635\u0641 \u0642\u0637\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637 \u0639\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0632\u0648\u0627\u064A\u0627 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0641\u064A PNG\u061B \u0646\u0632\u0651\u0644 \u0643\u0644 \u0635\u0648\u0631\u0629 \u0623\u0648 \u062C\u0645\u064A\u0639 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-fill-background", group: "image-editing", op: "imageBatchFillBackground", form: "imageBatchFillBackground", accept: "image/*", files: 2, title: { en: "Fill image backgrounds with a solid color in batch", ar: "\u0645\u0644\u0621 \u062E\u0644\u0641\u064A\u0627\u062A \u0627\u0644\u0635\u0648\u0631 \u0628\u0644\u0648\u0646 \u0645\u0648\u062D\u062F \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Place a selected solid color behind at least two images to replace transparent areas, producing opaque PNG copies that can be downloaded separately or as ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0636\u0639 \u0644\u0648\u0646\u064B\u0627 \u0645\u0648\u062D\u062F\u064B\u0627 \u062A\u062E\u062A\u0627\u0631\u0647 \u062E\u0644\u0641 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u0634\u0641\u0627\u0641\u0629\u060C \u0648\u0623\u0646\u0634\u0626 \u0646\u0633\u062E PNG \u0645\u0639\u062A\u0645\u0629 \u064A\u0645\u0643\u0646 \u062A\u0646\u0632\u064A\u0644\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-brightness", group: "image-editing", op: "imageBatchBrightness", form: "imageBatchBrightness", accept: "image/*", files: 2, title: { en: "Adjust image brightness in batch", ar: "\u0636\u0628\u0637 \u0633\u0637\u0648\u0639 \u0627\u0644\u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Set brightness from 0% to 300% for at least two images and download transparent PNG copies individually or as ZIP. Processing is local and sequential; animation and original metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0627\u0636\u0628\u0637 \u0627\u0644\u0633\u0637\u0648\u0639 \u0645\u0646 0% \u0625\u0644\u0649 300% \u0644\u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-contrast", group: "image-editing", op: "imageBatchContrast", form: "imageBatchContrast", accept: "image/*", files: 2, title: { en: "Adjust image contrast in batch", ar: "\u0636\u0628\u0637 \u062A\u0628\u0627\u064A\u0646 \u0627\u0644\u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Set contrast from 0% to 300% for at least two images and download transparent PNG copies individually or as ZIP. Processing is local and sequential; animation and original metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0627\u0636\u0628\u0637 \u0627\u0644\u062A\u0628\u0627\u064A\u0646 \u0645\u0646 0% \u0625\u0644\u0649 300% \u0644\u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-saturation", group: "image-editing", op: "imageBatchSaturation", form: "imageBatchSaturation", accept: "image/*", files: 2, title: { en: "Adjust image saturation in batch", ar: "\u0636\u0628\u0637 \u062A\u0634\u0628\u0639 \u0627\u0644\u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Set color saturation from 0% to 300% for at least two images and download transparent PNG copies individually or as ZIP. Processing is local and sequential; animation and original metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0627\u0636\u0628\u0637 \u062A\u0634\u0628\u0639 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0646 0% \u0625\u0644\u0649 300% \u0644\u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-hue", group: "image-editing", op: "imageBatchHue", form: "imageBatchHue", accept: "image/*", files: 2, title: { en: "Shift image colors in batch", ar: "\u0625\u0632\u0627\u062D\u0629 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Shift hue by a selected whole-number angle from \u2212180\xB0 to 180\xB0 across at least two images. Download transparent PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u063A\u064A\u0651\u0631 \u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646 \u0628\u0632\u0627\u0648\u064A\u0629 \u0635\u062D\u064A\u062D\u0629 \u062A\u062E\u062A\u0627\u0631\u0647\u0627 \u0645\u0646 \u2212180\xB0 \u0625\u0644\u0649 180\xB0 \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-blur", group: "image-editing", op: "imageBatchBlur", form: "imageBatchBlur", accept: "image/*", files: 2, title: { en: "Blur multiple images in batch", ar: "\u062A\u0645\u0648\u064A\u0647 \u0639\u062F\u0629 \u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Apply an adjustable 0\u201330 px blur to at least two images. The canvas keeps the original dimensions, so blur near the edges can be clipped. Download transparent PNG copies individually or as ZIP. Processing is local; animation and metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0637\u0628\u0651\u0642 \u062A\u0645\u0648\u064A\u0647\u064B\u0627 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u0636\u0628\u0637 \u0645\u0646 0 \u0625\u0644\u0649 30 \u0628\u0643\u0633\u0644 \u0639\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u062A\u062D\u062A\u0641\u0638 \u0627\u0644\u0644\u0648\u062D\u0629 \u0628\u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0623\u0635\u0644\u064A\u0629\u060C \u0644\u0630\u0644\u0643 \u0642\u062F \u064A\u064F\u0642\u0635\u0651 \u0627\u0644\u062A\u0645\u0648\u064A\u0647 \u0642\u0631\u0628 \u0627\u0644\u062D\u0648\u0627\u0641. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-pixelate", group: "image-editing", op: "imageBatchPixelate", form: "imageBatchPixelate", accept: "image/*", files: 2, title: { en: "Pixelate multiple images in batch", ar: "\u062A\u0628\u0643\u0633\u064A\u0644 \u0639\u062F\u0629 \u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Pixelate at least two images using adjustable 2\u201380 px blocks, then download transparent PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0625\u0644\u0649 \u0645\u0631\u0628\u0639\u0627\u062A \u0628\u0643\u0633\u0644 \u0628\u062D\u062C\u0645 \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637 \u0645\u0646 2 \u0625\u0644\u0649 80 \u0628\u0643\u0633\u0644\u060C \u062B\u0645 \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-trim-transparent", group: "image-editing", op: "imageBatchTrimTransparent", form: "imageBatchTrimTransparent", accept: "image/*", files: 2, title: { en: "Trim transparent borders from images in batch", ar: "\u0642\u0635 \u0627\u0644\u062D\u0648\u0627\u0641 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Remove transparent outer borders from at least two images using a configurable alpha threshold, preserving the visible pixels and their transparency in PNG. Processing is local and sequential; animation and metadata are not retained. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 10 megapixels per decoded image.", ar: "\u0623\u0632\u0644 \u0627\u0644\u062D\u0648\u0627\u0641 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0645\u0646 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u062D\u062F \u0623\u0644\u0641\u0627 \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637\u060C \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0638\u0627\u0647\u0631\u0629 \u0648\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0641\u064A PNG. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-remove-metadata", group: "image-editing", op: "imageBatchRemoveMetadata", form: "imageBatchRemoveMetadata", accept: "image/*", files: 2, title: { en: "Remove metadata from images in batch", ar: "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Re-encode at least two images as PNG to omit their original metadata; animated images are reduced to the browser-decoded frame. Download individual PNGs or a ZIP. Processing is local and sequential. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per source side and 40 megapixels per decoded image.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0628\u0635\u064A\u063A\u0629 PNG \u0644\u0625\u0632\u0627\u0644\u0629 \u0628\u064A\u0627\u0646\u0627\u062A\u0647\u0645\u0627 \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629\u061B \u0648\u062A\u064F\u062E\u062A\u0632\u0644 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0625\u0644\u0649 \u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u0630\u064A \u064A\u0641\u0643\u0651\u0647 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0646\u0632\u0651\u0644 \u0645\u0644\u0641\u0627\u062A PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0645\u0635\u062F\u0631 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-alpha-mask", group: "image-editing", op: "imageBatchAlphaMask", form: "imageBatchAlphaMask", accept: "image/*", files: 2, title: { en: "Create alpha masks from multiple images", ar: "\u0625\u0646\u0634\u0627\u0621 \u0623\u0642\u0646\u0639\u0629 \u0623\u0644\u0641\u0627 \u0645\u0646 \u0635\u0648\u0631 \u0645\u062A\u0639\u062F\u062F\u0629" }, description: { en: "Convert transparency into opaque grayscale masks for at least two images: black represents transparent pixels and white represents fully opaque pixels. Download PNG masks individually or as ZIP. Processing is local and sequential. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 10 megapixels per decoded image.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0625\u0644\u0649 \u0623\u0642\u0646\u0639\u0629 \u0631\u0645\u0627\u062F\u064A\u0629 \u0645\u0639\u062A\u0645\u0629 \u0644\u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644: \u0627\u0644\u0623\u0633\u0648\u062F \u0644\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0648\u0627\u0644\u0623\u0628\u064A\u0636 \u0644\u0644\u0645\u0639\u062A\u0645\u0629 \u062A\u0645\u0627\u0645\u064B\u0627. \u0646\u0632\u0651\u0644 \u0623\u0642\u0646\u0639\u0629 PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-color-replace", group: "image-editing", op: "imageBatchColorReplace", form: "imageBatchColorReplace", accept: "image/*", files: 2, title: { en: "Replace a selected color in multiple images", ar: "\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0644\u0648\u0646 \u0645\u062D\u062F\u062F \u0641\u064A \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Replace pixels within an adjustable Euclidean RGB tolerance (0\u2013442) in at least two images while preserving their alpha channels. Download transparent PNG copies individually or as ZIP. Processing is local. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 10 megapixels per decoded image.", ar: "\u0627\u0633\u062A\u0628\u062F\u0644 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0648\u0627\u0642\u0639\u0629 \u0636\u0645\u0646 \u0647\u0627\u0645\u0634 \u0645\u0633\u0627\u0641\u0629 RGB \u0625\u0642\u0644\u064A\u062F\u064A\u0629 \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637 (0\u2013442) \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0642\u0646\u0648\u0627\u062A \u0623\u0644\u0641\u0627. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-chroma-key", group: "image-editing", op: "imageBatchChromaKey", form: "imageBatchChromaKey", accept: "image/*", files: 2, title: { en: "Make a selected color transparent in multiple images", ar: "\u062C\u0639\u0644 \u0644\u0648\u0646 \u0645\u062D\u062F\u062F \u0634\u0641\u0627\u0641\u064B\u0627 \u0641\u064A \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Make pixels near a selected color transparent across at least two images. The tolerance control maps to an RGB distance of up to 2.5 times its 0\u2013180 value. Download transparent PNG copies individually or as ZIP. Processing is local. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 10 megapixels per decoded image.", ar: "\u0627\u062C\u0639\u0644 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0644\u0648\u0646 \u062A\u062D\u062F\u062F\u0647 \u0634\u0641\u0627\u0641\u0629 \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u064A\u0642\u0627\u0628\u0644 \u0647\u0627\u0645\u0634 \u0627\u0644\u0644\u0648\u0646 \u0645\u0633\u0627\u0641\u0629 RGB \u062A\u0635\u0644 \u0625\u0644\u0649 2.5 \u0636\u0639\u0641 \u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u0645\u0646 0 \u0625\u0644\u0649 180. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0628\u0634\u0641\u0627\u0641\u064A\u062A\u0647\u0627 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-sharpen", group: "image-editing", op: "imageBatchSharpen", form: "imageBatchSharpen", accept: "image/*", files: 2, title: { en: "Sharpen multiple images in batch", ar: "\u0632\u064A\u0627\u062F\u0629 \u062D\u062F\u0629 \u0639\u062F\u0629 \u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Apply a local sharpening kernel to at least two images and download PNG copies individually or as ZIP. Alpha is retained; animation and metadata are not. Processing is sequential, with a 25-megapixel per-image limit to control working memory.", ar: "\u0637\u0628\u0651\u0642 \u0645\u0631\u0634\u062D \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u062D\u062F\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0639\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u064F\u062D\u0641\u0638 \u0623\u0644\u0641\u0627\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u060C \u0645\u0639 \u062D\u062F 25 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629 \u0644\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0639\u0645\u0644." } },
    { id: "image-batch-threshold", group: "image-editing", op: "imageBatchThreshold", form: "imageBatchThreshold", accept: "image/*", files: 2, title: { en: "Convert multiple images to black and white", ar: "\u062A\u062D\u0648\u064A\u0644 \u0639\u062F\u0629 \u0635\u0648\u0631 \u0625\u0644\u0649 \u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F" }, description: { en: "Use an adjustable luminance cutoff from 0 to 255 to make pixels black or white across at least two images. Source transparency is preserved. Download PNG copies individually or as ZIP. Processing is local. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u0627\u0633\u062A\u062E\u062F\u0645 \u062D\u062F \u0633\u0637\u0648\u0639 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u0636\u0628\u0637 \u0645\u0646 0 \u0625\u0644\u0649 255 \u0644\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0625\u0644\u0649 \u0627\u0644\u0623\u0633\u0648\u062F \u0623\u0648 \u0627\u0644\u0623\u0628\u064A\u0636 \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u062A\u064F\u062D\u0641\u0638 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0645\u0635\u062F\u0631. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-duotone", group: "image-editing", op: "imageBatchDuotone", form: "imageBatchDuotone", accept: "image/*", files: 2, title: { en: "Apply custom duotone colors to multiple images", ar: "\u062A\u0637\u0628\u064A\u0642 \u0644\u0648\u0646\u064A\u0646 \u0645\u062E\u0635\u0635\u064A\u0646 \u0639\u0644\u0649 \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Map shadows and highlights to two selected colors across at least two images while retaining transparency. Download PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0638\u0644\u0627\u0644 \u0648\u0627\u0644\u0625\u0636\u0627\u0621\u0627\u062A \u0625\u0644\u0649 \u0644\u0648\u0646\u064A\u0646 \u062A\u062E\u062A\u0627\u0631\u0647\u0645\u0627 \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-posterize", group: "image-editing", op: "imageBatchPosterize", form: "imageBatchPosterize", accept: "image/*", files: 2, title: { en: "Reduce color levels in multiple images", ar: "\u062A\u0642\u0644\u064A\u0644 \u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0641\u064A \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Reduce each RGB channel to an adjustable 2\u201316 levels across at least two images. Transparency is retained. Download PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u0642\u0644\u0651\u0644 \u0643\u0644 \u0642\u0646\u0627\u0629 RGB \u0625\u0644\u0649 \u0639\u062F\u062F \u062F\u0631\u062C\u0627\u062A \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637 \u0645\u0646 2 \u0625\u0644\u0649 16 \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-gamma", group: "image-editing", op: "imageBatchGamma", form: "imageBatchGamma", accept: "image/*", files: 2, title: { en: "Adjust gamma for multiple images", ar: "\u0636\u0628\u0637 \u062C\u0627\u0645\u0627 \u0644\u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Apply a gamma curve from 0.1 to 4 to at least two images while preserving transparency. Download PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u0637\u0628\u0651\u0642 \u0645\u0646\u062D\u0646\u0649 \u062C\u0627\u0645\u0627 \u0645\u0646 0.1 \u0625\u0644\u0649 4 \u0639\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-solarize", group: "image-editing", op: "imageBatchSolarize", form: "imageBatchSolarize", accept: "image/*", files: 2, title: { en: "Solarize multiple images in batch", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u0623\u062B\u064A\u0631 \u0627\u0644\u0633\u0648\u0644\u0627\u0631\u064A\u0632 \u0639\u0644\u0649 \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Invert each RGB channel value at or above a configurable threshold from 0 to 255 across at least two images, while preserving transparency. Download PNG copies individually or as ZIP. Processing is local; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u0627\u0639\u0643\u0633 \u0642\u064A\u0645\u0629 \u0643\u0644 \u0642\u0646\u0627\u0629 RGB \u0639\u0646\u062F \u0627\u0644\u062D\u062F \u0627\u0644\u0645\u062D\u062F\u062F \u0623\u0648 \u0623\u0639\u0644\u0649 \u0645\u0646\u0647\u060C \u0645\u0646 0 \u0625\u0644\u0649 255\u060C \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-emboss", group: "image-editing", op: "imageBatchEmboss", form: "imageBatchEmboss", accept: "image/*", files: 2, title: { en: "Create an embossed effect on multiple images", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u0623\u062B\u064A\u0631 \u0628\u0627\u0631\u0632 \u0639\u0644\u0649 \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Apply a relief-style emboss kernel to at least two images and download PNG copies individually or as ZIP. Alpha is retained; animation and metadata are not. Processing is local and sequential, limited to 25 megapixels per decoded image to control working memory.", ar: "\u0637\u0628\u0651\u0642 \u0645\u0631\u0634\u062D\u064B\u0627 \u0628\u0627\u0631\u0632\u064B\u0627 \u0628\u0623\u0633\u0644\u0648\u0628 \u0627\u0644\u0646\u0642\u0634 \u0639\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u064F\u062D\u0641\u0638 \u0623\u0644\u0641\u0627\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u060C \u0628\u062D\u062F 25 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629 \u0644\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0639\u0645\u0644." } },
    { id: "image-batch-edge-detection", group: "image-editing", op: "imageBatchEdge", form: "imageBatchEdge", accept: "image/*", files: 2, title: { en: "Detect edges in multiple images", ar: "\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u062D\u0648\u0627\u0641 \u0641\u064A \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Detect luminance edges using an adjustable visibility threshold from 0 to 255 in at least two images. Download grayscale PNG results individually or as ZIP; source alpha is retained. Processing is local and sequential, limited to 25 megapixels per decoded image.", ar: "\u0627\u0643\u062A\u0634\u0641 \u062D\u0648\u0627\u0641 \u0627\u0644\u0633\u0637\u0648\u0639 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u062D\u062F \u0638\u0647\u0648\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637 \u0645\u0646 0 \u0625\u0644\u0649 255 \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u0646\u0632\u0651\u0644 \u0646\u062A\u0627\u0626\u062C PNG \u0628\u062A\u062F\u0631\u062C\u0627\u062A \u0631\u0645\u0627\u062F\u064A\u0629 \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP\u060C \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0623\u0644\u0641\u0627 \u0627\u0644\u0645\u0635\u062F\u0631. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u060C \u0628\u062D\u062F 25 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-film-grain", group: "image-editing", op: "imageBatchGrain", form: "imageBatchGrain", accept: "image/*", files: 2, title: { en: "Add film grain to multiple images", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u062D\u0628\u0628 \u0633\u064A\u0646\u0645\u0627\u0626\u064A \u0644\u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Add controlled film grain at 0\u2013100% strength to at least two images while preserving transparency. Download PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u0623\u0636\u0641 \u062A\u062D\u0628\u0628\u064B\u0627 \u0633\u064A\u0646\u0645\u0627\u0626\u064A\u064B\u0627 \u0628\u0642\u0648\u0629 \u0645\u0646 0 \u0625\u0644\u0649 100% \u0625\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-photo-filters", group: "image-editing", op: "imageBatchPhotoFilter", form: "imageBatchPhotoFilter", accept: "image/*", files: 2, title: { en: "Apply a photo filter to multiple images", ar: "\u062A\u0637\u0628\u064A\u0642 \u0641\u0644\u062A\u0631 \u062A\u0635\u0648\u064A\u0631 \u0639\u0644\u0649 \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Choose Noir, Warm, Cool, Matte, or Vintage and apply the preset to at least two images while preserving transparency. Download PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u0627\u062E\u062A\u0631 \u0641\u0644\u062A\u0631 Noir \u0623\u0648 Warm \u0623\u0648 Cool \u0623\u0648 Matte \u0623\u0648 Vintage \u0648\u0637\u0628\u0651\u0642\u0647 \u0639\u0644\u0649 \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-batch-pencil-sketch", group: "image-editing", op: "imageBatchSketch", form: "imageBatchSketch", accept: "image/*", files: 2, title: { en: "Turn multiple images into pencil sketches", ar: "\u062A\u062D\u0648\u064A\u0644 \u0639\u062F\u0629 \u0635\u0648\u0631 \u0625\u0644\u0649 \u0631\u0633\u0648\u0645\u0627\u062A \u0642\u0644\u0645 \u0631\u0635\u0627\u0635" }, description: { en: "Create grayscale pencil-sketch effects with an adjustable line threshold from 0 to 255 for at least two images. Download PNG results individually or as ZIP; source alpha is retained. Processing is local and limited to 10 megapixels per decoded image to control working memory.", ar: "\u0623\u0646\u0634\u0626 \u062A\u0623\u062B\u064A\u0631 \u0631\u0633\u0645 \u0628\u0642\u0644\u0645 \u0631\u0635\u0627\u0635 \u0628\u062A\u062F\u0631\u062C\u0627\u062A \u0631\u0645\u0627\u062F\u064A\u0629 \u0645\u0639 \u062D\u062F \u062E\u0637\u0648\u0637 \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637 \u0645\u0646 0 \u0625\u0644\u0649 255 \u0644\u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u0646\u0632\u0651\u0644 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0628\u0635\u064A\u063A\u0629 PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP\u060C \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0623\u0644\u0641\u0627 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0648\u0645\u062D\u062F\u0648\u062F\u0629 \u0628\u064010 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629 \u0644\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0639\u0645\u0644." } },
    { id: "image-batch-vignette", group: "image-editing", op: "imageBatchVignette", form: "imageBatchVignette", accept: "image/*", files: 2, title: { en: "Apply a vignette to multiple images", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u0638\u0644\u064A\u0644 \u0627\u0644\u062D\u0648\u0627\u0641 \u0639\u0644\u0649 \u0639\u062F\u0629 \u0635\u0648\u0631" }, description: { en: "Darken image edges with an adjustable 0\u2013100% vignette strength across at least two images while preserving transparency. Download PNG copies individually or as ZIP. Processing is local and sequential; animation and metadata are not preserved. Limits: 100 images, 64 MiB each, 128 MiB total input and PNG output, 10,000 px per side and 40 megapixels per decoded image.", ar: "\u063A\u0645\u0651\u0642 \u062D\u0648\u0627\u0641 \u0627\u0644\u0635\u0648\u0631 \u0628\u0642\u0648\u0629 \u062A\u0638\u0644\u064A\u0644 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0636\u0628\u0637 \u0645\u0646 0 \u0625\u0644\u0649 100% \u0641\u064A \u0635\u0648\u0631\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0625\u062E\u0631\u0627\u062C PNG\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "image-flip", group: "image-editing", op: "imageFlip", form: "imageFlip", accept: "image/*", files: 1, title: { en: "Flip an image", ar: "\u0642\u0644\u0628 \u0635\u0648\u0631\u0629" }, description: { en: "Flip an image horizontally or vertically and download the edited copy.", ar: "\u0627\u0642\u0644\u0628 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0641\u0642\u064A\u064B\u0627 \u0623\u0648 \u0639\u0645\u0648\u062F\u064A\u064B\u0627 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u062F\u0651\u0644\u0629." } },
    { id: "image-batch-flip", group: "image-editing", op: "imageBatchFlip", form: "imageFlip", accept: "image/*", files: 2, title: { en: "Flip multiple images in one batch", ar: "\u0642\u0644\u0628 \u0639\u062F\u0629 \u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Flip at least two images horizontally or vertically and download the PNG files individually or together as a ZIP. Processing is local and sequential; transparency is preserved, but animation and metadata are not. Limits: 100 images, 64 MiB per input and 128 MiB total input, 10,000 px per side and 40 megapixels per image after decoding; a 256 MiB estimated working-memory limit can be stricter. PNG output is limited to 128 MiB per file and in total.", ar: "\u0627\u0642\u0644\u0628 \u0635\u0648\u0631\u062A\u064A\u0646 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0623\u0641\u0642\u064A\u064B\u0627 \u0623\u0648 \u0631\u0623\u0633\u064A\u064B\u0627\u060C \u0648\u0646\u0632\u0651\u0644 \u0645\u0644\u0641\u0627\u062A PNG \u0645\u0646\u0641\u0631\u062F\u0629 \u0623\u0648 \u0645\u0639\u064B\u0627 \u0641\u064A ZIP. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641 \u0625\u062F\u062E\u0627\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632\u061B \u0648\u0642\u062F \u064A\u0643\u0648\u0646 \u062D\u062F \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0642\u062F\u0651\u0631\u0629 \u0627\u0644\u0628\u0627\u0644\u063A 256 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0623\u0643\u062B\u0631 \u062A\u0642\u064A\u064A\u062F\u064B\u0627. \u0627\u0644\u062D\u062F 128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 PNG \u0648\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u062E\u0631\u062C\u0627\u062A." } },
    { id: "image-watermark", group: "image-editing", op: "imageWatermark", form: "imageWatermark", accept: "image/*", files: 1, title: { en: "Add an image watermark", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629" }, description: { en: "Overlay custom text on an image with adjustable color, size, and placement.", ar: "\u0623\u0636\u0641 \u0646\u0635\u064B\u0627 \u0645\u062E\u0635\u0635\u064B\u0627 \u0641\u0648\u0642 \u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u0644\u0648\u0646 \u0648\u0627\u0644\u062D\u062C\u0645 \u0648\u0627\u0644\u0645\u0648\u0636\u0639." } },
    { id: "image-text-overlay", group: "image-editing", op: "imageText", form: "imageText", accept: "image/*", files: 1, title: { en: "Add text to an image", ar: "\u0625\u0636\u0627\u0641\u0629 \u0646\u0635 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629" }, description: { en: "Place a caption on an image with a readable background and configurable alignment.", ar: "\u0636\u0639 \u062A\u0639\u0644\u064A\u0642\u064B\u0627 \u0646\u0635\u064A\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0644\u0641\u064A\u0629 \u0648\u0627\u0636\u062D\u0629 \u0648\u0645\u062D\u0627\u0630\u0627\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062E\u0635\u064A\u0635." } },
    { id: "image-caption-bar", group: "image-editing", op: "imageCaptionBar", form: "imageCaptionBar", accept: "image/*", files: 1, title: { en: "Add a caption bar above or below an image", ar: "\u0625\u0636\u0627\u0641\u0629 \u0634\u0631\u064A\u0637 \u062A\u0639\u0644\u064A\u0642 \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0648 \u0623\u0633\u0641\u0644\u0647\u0627" }, description: { en: "Expand the canvas with a solid caption bar above or below the image. The decoded image is drawn unscaled with transparency; text wraps to fit and the result is a PNG. Limit: 64 MiB input and 10,000 UTF-16 units of caption text. Browser fonts determine glyph fallback.", ar: "\u0648\u0633\u0651\u0639 \u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0634\u0631\u064A\u0637 \u062A\u0639\u0644\u064A\u0642 \u0628\u0644\u0648\u0646 \u0645\u0648\u062D\u062F \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0648 \u0623\u0633\u0641\u0644\u0647\u0627. \u062A\u064F\u0631\u0633\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0641\u0643\u0648\u0643\u0629 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631 \u062D\u062C\u0645\u0647\u0627 \u0645\u0639 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629\u060C \u0648\u064A\u0644\u062A\u0641 \u0627\u0644\u0646\u0635 \u0644\u064A\u0644\u0627\u0626\u0645 \u0627\u0644\u0645\u0633\u0627\u062D\u0629\u060C \u0648\u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u0646\u0627\u062A\u062C PNG. \u0627\u0644\u062D\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0635\u0648\u0631\u0629 \u064810,000 \u0648\u062D\u062F\u0629 UTF-16 \u0644\u0644\u062A\u0639\u0644\u064A\u0642. \u064A\u062D\u062F\u062F \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u062E\u0637 \u0627\u0644\u0628\u062F\u064A\u0644 \u0644\u0644\u062D\u0631\u0648\u0641." } },
    { id: "image-grayscale", group: "image-editing", op: "imageGrayscale", form: "none", accept: "image/*", files: 1, title: { en: "Make an image grayscale", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F" }, description: { en: "Convert a color image to grayscale while preserving its original pixel dimensions.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0644\u0648\u0646\u0629 \u0625\u0644\u0649 \u062A\u062F\u0631\u062C\u0627\u062A \u0631\u0645\u0627\u062F\u064A\u0629 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0623\u0628\u0639\u0627\u062F\u0647\u0627." } },
    { id: "image-sepia", group: "image-editing", op: "imageSepia", form: "none", accept: "image/*", files: 1, title: { en: "Apply a sepia image effect", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u0623\u062B\u064A\u0631 \u0633\u064A\u0628\u064A\u0627 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Give an image a warm sepia tone using a browser canvas filter.", ar: "\u0623\u0636\u0641 \u0644\u0644\u0635\u0648\u0631\u0629 \u062F\u0631\u062C\u0629 \u0633\u064A\u0628\u064A\u0627 \u062F\u0627\u0641\u0626\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u0631\u0634\u062D Canvas \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "image-invert", group: "image-editing", op: "imageInvert", form: "none", accept: "image/*", files: 1, title: { en: "Invert image colors", ar: "\u0639\u0643\u0633 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Create a negative-color version of an image and save it locally.", ar: "\u0623\u0646\u0634\u0626 \u0646\u0633\u062E\u0629 \u0645\u0639\u0643\u0648\u0633\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u062D\u0641\u0638\u0647\u0627 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "threshold-image", group: "image-editing", op: "imageThreshold", form: "imageThreshold", accept: "image/*", files: 1, title: { en: "Convert an image to pure black and white", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F \u062E\u0627\u0644\u0635" }, description: { en: "Use an adjustable luminance cutoff to make every image pixel black or white. Source alpha is preserved. Processing is local; limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u0627\u0633\u062A\u062E\u062F\u0645 \u062D\u062F\u064B\u0627 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u0636\u0628\u0637 \u0644\u0644\u0633\u0637\u0648\u0639 \u0644\u062A\u062D\u0648\u064A\u0644 \u0643\u0644 \u0628\u0643\u0633\u0644 \u0625\u0644\u0649 \u0623\u0633\u0648\u062F \u0623\u0648 \u0623\u0628\u064A\u0636\u060C \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "duotone-generator", group: "image-editing", op: "imageDuotone", form: "imageDuotone", accept: "image/*", files: 1, title: { en: "Create a duotone image", ar: "\u0625\u0646\u0634\u0627\u0621 \u0635\u0648\u0631\u0629 \u0628\u0644\u0648\u0646\u064A\u0646" }, description: { en: "Map image shadows and highlights to two colors of your choice while retaining source transparency. Processing is local; limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0638\u0644\u0627\u0644 \u0648\u0627\u0644\u0625\u0636\u0627\u0621\u0627\u062A \u0625\u0644\u0649 \u0644\u0648\u0646\u064A\u0646 \u062A\u062E\u062A\u0627\u0631\u0647\u0645\u0627 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "hue-shift", group: "image-editing", op: "imageHue", form: "imageHue", accept: "image/*", files: 1, title: { en: "Shift image hues", ar: "\u062A\u063A\u064A\u064A\u0631 \u062F\u0631\u062C\u0627\u062A \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Rotate image colors around the HSL hue wheel by up to 180 degrees without changing transparency. Processing is local; limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u062F\u0648\u0651\u0631 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u062D\u0648\u0644 \u0639\u062C\u0644\u0629 HSL \u062D\u062A\u0649 180 \u062F\u0631\u062C\u0629 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "vignette-effect", group: "image-editing", op: "imageVignette", form: "imageVignette", accept: "image/*", files: 1, title: { en: "Add a vignette to an image", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0638\u0644\u064A\u0644 \u062D\u0648\u0627\u0641 \u0644\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Darken photo edges smoothly with an adjustable vignette while preserving source transparency. Processing is local; limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u0638\u0644\u0651\u0644 \u062D\u0648\u0627\u0641 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0633\u0644\u0627\u0633\u0629 \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u0642\u0648\u0629 \u0648\u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "posterize-image", group: "image-editing", op: "imagePosterize", form: "imagePosterize", accept: "image/*", files: 1, title: { en: "Posterize an image", ar: "\u062A\u0642\u0644\u064A\u0644 \u062F\u0631\u062C\u0627\u062A \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Reduce each color channel to a chosen number of discrete levels for a poster-art look. Alpha is preserved; processing is local. Limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u0642\u0644\u0651\u0644 \u0639\u062F\u062F \u062F\u0631\u062C\u0627\u062A \u0643\u0644 \u0642\u0646\u0627\u0629 \u0644\u0648\u0646\u064A\u0629 \u0625\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u062A\u062E\u062A\u0627\u0631\u0647 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0645\u0638\u0647\u0631 \u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062A. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "solarize-image", group: "image-editing", op: "imageSolarize", form: "imageSolarize", accept: "image/*", files: 1, title: { en: "Apply a solarize effect", ar: "\u062A\u0637\u0628\u064A\u0642 \u062A\u0623\u062B\u064A\u0631 \u0633\u0648\u0644\u0627\u0631\u064A\u0632" }, description: { en: "Partially invert image color channels above an adjustable threshold for a classic solarization effect. Alpha is preserved; processing is local. Limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u0627\u0639\u0643\u0633 \u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0644\u0648\u0646 \u062C\u0632\u0626\u064A\u064B\u0627 \u0641\u0648\u0642 \u062D\u062F \u062A\u062E\u062A\u0627\u0631\u0647 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u062A\u0623\u062B\u064A\u0631 \u0633\u0648\u0644\u0627\u0631\u064A\u0632 \u0627\u0644\u0643\u0644\u0627\u0633\u064A\u0643\u064A. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "emboss-effect", group: "image-editing", op: "imageEmboss", form: "none", accept: "image/*", files: 1, title: { en: "Emboss an image", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0623\u062B\u064A\u0631 \u0646\u0642\u0634 \u0644\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Apply a 3\xD73 relief convolution to create a raised, engraved look while retaining transparency. Processing is local; limits: 64 MiB, 20,000 px per side, and 25 megapixels after decoding.", ar: "\u0637\u0628\u0651\u0642 \u0645\u0631\u0634\u062D \u0646\u0642\u0634 3\xD73 \u0644\u0625\u0646\u0634\u0627\u0621 \u0645\u0638\u0647\u0631 \u0628\u0627\u0631\u0632 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064825 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "edge-detection", group: "image-editing", op: "imageEdge", form: "imageEdge", accept: "image/*", files: 1, title: { en: "Detect edges in an image", ar: "\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u062D\u0648\u0627\u0641 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Create a grayscale edge map from image luminance gradients and tune the visibility threshold. Alpha is preserved; processing is local. Limits: 64 MiB, 20,000 px per side, and 25 megapixels after decoding.", ar: "\u0623\u0646\u0634\u0626 \u062E\u0631\u064A\u0637\u0629 \u062D\u0648\u0627\u0641 \u0631\u0645\u0627\u062F\u064A\u0629 \u0645\u0646 \u062A\u062F\u0631\u062C\u0627\u062A \u0633\u0637\u0648\u0639 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u0636\u0628\u0637 \u062D\u062F \u0638\u0647\u0648\u0631\u0647\u0627. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064825 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "film-grain", group: "image-editing", op: "imageGrain", form: "imageGrain", accept: "image/*", files: 1, title: { en: "Add film grain to an image", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u062D\u0628\u0628 \u0633\u064A\u0646\u0645\u0627\u0626\u064A \u0644\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Add adjustable, repeatable luminance and color grain for an analog film texture. Alpha is preserved; processing is local. Limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u0623\u0636\u0641 \u062A\u062D\u0628\u0628\u064B\u0627 \u0644\u0648\u0646\u064A\u064B\u0627 \u0648\u0633\u0637\u0648\u0639\u064A\u064B\u0627 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u0636\u0628\u0637 \u0628\u0645\u0644\u0645\u0633 \u0627\u0644\u0641\u064A\u0644\u0645 \u0627\u0644\u062A\u0646\u0627\u0638\u0631\u064A. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "photo-filter-presets", group: "image-editing", op: "imageFilter", form: "imageFilter", accept: "image/*", files: 1, title: { en: "Apply a photo filter preset", ar: "\u062A\u0637\u0628\u064A\u0642 \u0641\u0644\u062A\u0631 \u062C\u0627\u0647\u0632 \u0644\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Apply a local color treatment with Noir, Warm, Cool, Matte, and Vintage presets while retaining source transparency. Limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u0637\u0628\u0651\u0642 \u0645\u0639\u0627\u0644\u062C\u0629 \u0644\u0648\u0646\u064A\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0641\u0644\u0627\u062A\u0631 \u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F \u0633\u064A\u0646\u0645\u0627\u0626\u064A \u0648\u062F\u0627\u0641\u0626 \u0648\u0628\u0627\u0631\u062F \u0648\u0645\u0637\u0641\u064A \u0648\u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "gamma-correction", group: "image-editing", op: "imageGamma", form: "imageGamma", accept: "image/*", files: 1, title: { en: "Correct image gamma", ar: "\u062A\u0635\u062D\u064A\u062D \u062C\u0627\u0645\u0627 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Adjust midtone brightness with a gamma curve while preserving highlights, shadows, and alpha. Processing is local; limits: 64 MiB, 20,000 px per side, and 100 megapixels after decoding.", ar: "\u0627\u0636\u0628\u0637 \u0633\u0637\u0648\u0639 \u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629 \u0628\u0645\u0646\u062D\u0646\u0649 \u062C\u0627\u0645\u0627 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0625\u0636\u0627\u0621\u0627\u062A \u0648\u0627\u0644\u0638\u0644\u0627\u0644 \u0648\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "photo-to-sketch", group: "image-editing", op: "imageSketch", form: "imageSketch", accept: "image/*", files: 1, title: { en: "Turn a photo into a pencil-style sketch", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0631\u0633\u0645 \u0628\u0627\u0644\u0642\u0644\u0645 \u0627\u0644\u0631\u0635\u0627\u0635" }, description: { en: "Create light grayscale areas with dark luminance-gradient outlines; this is a sketch-style edge treatment, not a hand-drawn reconstruction. Alpha is preserved. Local limits: 64 MiB, 20,000 px per side, and 10 megapixels after decoding.", ar: "\u0623\u0646\u0634\u0626 \u0645\u0633\u0627\u062D\u0627\u062A \u0631\u0645\u0627\u062F\u064A\u0629 \u0641\u0627\u062A\u062D\u0629 \u0645\u0639 \u062E\u0637\u0648\u0637 \u062F\u0627\u0643\u0646\u0629 \u0645\u0646 \u062A\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0633\u0637\u0648\u0639\u061B \u0647\u0630\u0627 \u062A\u0623\u062B\u064A\u0631 \u062D\u0648\u0627\u0641 \u0628\u0623\u0633\u0644\u0648\u0628 \u0627\u0644\u0631\u0633\u0645 \u0648\u0644\u064A\u0633 \u0625\u0639\u0627\u062F\u0629 \u0631\u0633\u0645 \u064A\u062F\u0648\u064A\u064B\u0627. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644\u0627\u062A \u0628\u0639\u062F \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632." } },
    { id: "remove-metadata", group: "image-editing", op: "imageRemoveMetadata", form: "none", accept: "image/*", files: 1, title: { en: "Remove image metadata", ar: "\u0625\u0632\u0627\u0644\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0648\u0635\u0641\u064A\u0629" }, description: { en: "Re-encode a browser-decoded image as a fresh PNG to discard source metadata such as EXIF. Pixel appearance and orientation may be browser-decoded; animation, original compression, and embedded profiles are not retained. Local limits: 64 MiB, 20,000 px per side, and 100 megapixels.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0639\u062F \u0641\u0643\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0643\u0645\u0644\u0641 PNG \u062C\u062F\u064A\u062F \u0644\u0644\u062A\u062E\u0644\u0635 \u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0635\u062F\u0631 \u0645\u062B\u0644 EXIF. \u0642\u062F \u064A\u062A\u0623\u062B\u0631 \u0627\u0644\u0645\u0638\u0647\u0631 \u0648\u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0628\u0641\u0643 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0636\u063A\u0637 \u0627\u0644\u0645\u0635\u062F\u0631 \u0623\u0648 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0636\u0644\u0639 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644." } },
    { id: "screenshot-stitch-vertical", group: "image-editing", op: "imageStitchVertical", form: "imageStitch", accept: "image/*", files: 2, title: { en: "Stitch screenshots vertically", ar: "\u0636\u0645 \u0644\u0642\u0637\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0629 \u0631\u0623\u0633\u064A\u064B\u0627" }, description: { en: "Stack 2\u201320 images vertically at their natural decoded size, centered with an optional gap and background. This does not automatically detect or remove screenshot overlap. Processing is local; limits: 64 MiB per input, 128 MiB total, 40 megapixels combined source, and 50 megapixels output.", ar: "\u0631\u062A\u0651\u0628 \u0645\u0646 \u0635\u0648\u0631\u062A\u064A\u0646 \u0625\u0644\u0649 20 \u0635\u0648\u0631\u0629 \u0631\u0623\u0633\u064A\u064B\u0627 \u0628\u0623\u0628\u0639\u0627\u062F\u0647\u0627 \u0627\u0644\u0645\u0641\u0643\u0648\u0643\u0629 \u0627\u0644\u0637\u0628\u064A\u0639\u064A\u0629 \u0645\u0639 \u062A\u0648\u0633\u064A\u0637\u0647\u0627 \u0648\u0625\u0636\u0627\u0641\u0629 \u0645\u0633\u0627\u0641\u0629 \u0648\u062E\u0644\u0641\u064A\u0629 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u062A\u064A\u0646. \u0644\u0627 \u064A\u0643\u062A\u0634\u0641 \u0627\u0644\u0623\u062F\u0627\u0629 \u062A\u062F\u0627\u062E\u0644 \u0644\u0642\u0637\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0629 \u0623\u0648 \u062A\u0632\u064A\u0644\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0645\u0635\u0627\u062F\u0631 \u0645\u062C\u062A\u0645\u0639\u0629 \u064850 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0646\u0627\u062A\u062C." } },
    { id: "screenshot-stitch-horizontal", group: "image-editing", op: "imageStitchHorizontal", form: "imageStitch", accept: "image/*", files: 2, title: { en: "Stitch images side by side", ar: "\u0636\u0645 \u0627\u0644\u0635\u0648\u0631 \u062C\u0646\u0628\u064B\u0627 \u0625\u0644\u0649 \u062C\u0646\u0628" }, description: { en: "Join 2\u201320 images horizontally at their natural decoded size, centered with an optional gap and background. This does not automatically detect or remove image overlap. Processing is local; limits: 64 MiB per input, 128 MiB total, 40 megapixels combined source, and 50 megapixels output.", ar: "\u0636\u0645 \u0645\u0646 \u0635\u0648\u0631\u062A\u064A\u0646 \u0625\u0644\u0649 20 \u0635\u0648\u0631\u0629 \u0623\u0641\u0642\u064A\u064B\u0627 \u0628\u0623\u0628\u0639\u0627\u062F\u0647\u0627 \u0627\u0644\u0645\u0641\u0643\u0648\u0643\u0629 \u0627\u0644\u0637\u0628\u064A\u0639\u064A\u0629 \u0645\u0639 \u062A\u0648\u0633\u064A\u0637\u0647\u0627 \u0648\u0625\u0636\u0627\u0641\u0629 \u0645\u0633\u0627\u0641\u0629 \u0648\u062E\u0644\u0641\u064A\u0629 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u062A\u064A\u0646. \u0644\u0627 \u064A\u0643\u062A\u0634\u0641 \u0627\u0644\u0623\u062F\u0627\u0629 \u062A\u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0648\u0631 \u0623\u0648 \u062A\u0632\u064A\u0644\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0645\u0635\u0627\u062F\u0631 \u0645\u062C\u062A\u0645\u0639\u0629 \u064850 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0646\u0627\u062A\u062C." } },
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
    { id: "image-duplicate-finder", group: "image-editing", op: "imageDuplicates", form: "imageDuplicates", accept: "image/*", files: 2, title: { en: "Find visually similar images", ar: "\u0627\u0644\u0639\u062B\u0648\u0631 \u0627\u0644\u062A\u0642\u0631\u064A\u0628\u064A \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u062A\u0634\u0627\u0628\u0647\u0629" }, description: { en: "Compare 2\u2013100 local images using 64-bit average hashes from 8\xD78 downscaled luminance samples. Choose a Hamming-distance threshold from 0\u201364 and export a TXT or JSON report. Similarity is approximate\u2014not proof of identical files\u2014and groups are transitive. Animated images use one browser-decoded frame. Limits: 64 MiB per file, 128 MiB total input, 100 megapixels per image. Images are decoded sequentially and only compact hashes are retained.", ar: "\u0642\u0627\u0631\u0646 \u0645\u0646 \u0635\u0648\u0631\u062A\u064A\u0646 \u0625\u0644\u0649 100 \u0635\u0648\u0631\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0628\u0635\u0645\u0627\u062A average hash \u0628\u0637\u0648\u0644 64 \u0628\u062A \u0645\u0646 \u0639\u064A\u0646\u0627\u062A \u0633\u0637\u0648\u0639 \u0645\u0635\u063A\u0651\u0631\u0629 \u0625\u0644\u0649 8\xD78. \u0627\u062E\u062A\u0631 \u062D\u062F \u0645\u0633\u0627\u0641\u0629 Hamming \u0645\u0646 0 \u0625\u0644\u0649 64 \u0648\u0646\u0632\u0651\u0644 \u062A\u0642\u0631\u064A\u0631 TXT \u0623\u0648 JSON. \u0627\u0644\u062A\u0634\u0627\u0628\u0647 \u062A\u0642\u0631\u064A\u0628\u064A \u0648\u0644\u0627 \u064A\u062B\u0628\u062A \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0645\u0644\u0641\u0627\u062A\u060C \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0627\u0646\u062A\u0642\u0627\u0644\u064A\u0629. \u062A\u064F\u062D\u0644\u0644 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0628\u0625\u0637\u0627\u0631 \u0648\u0627\u062D\u062F \u064A\u0641\u0643\u0651\u0647 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0643\u0644\u0647\u060C \u0648100 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629. \u062A\u064F\u0641\u0643 \u0627\u0644\u0635\u0648\u0631 \u062A\u0628\u0627\u0639\u064B\u0627 \u0648\u0644\u0627 \u062A\u064F\u062D\u062A\u0641\u0638 \u0625\u0644\u0627 \u0628\u0627\u0644\u0628\u0635\u0645\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0635\u0631\u0629." } },
    { id: "image-split-grid", group: "image-editing", op: "imageGridSplit", form: "imageGrid", accept: "image/*", files: 1, title: { en: "Split an image into a grid", ar: "\u062A\u0642\u0633\u064A\u0645 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0634\u0628\u0643\u0629" }, description: { en: "Slice an image into equal rows and columns and download the pieces in a ZIP.", ar: "\u0642\u0633\u0651\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0635\u0641\u0648\u0641 \u0648\u0623\u0639\u0645\u062F\u0629 \u0645\u062A\u0633\u0627\u0648\u064A\u0629 \u0648\u0646\u0632\u0651\u0644 \u0627\u0644\u0623\u062C\u0632\u0627\u0621 \u0641\u064A ZIP." } },
    { id: "image-passport-print-sheet", group: "image-editing", op: "imagePassportGrid", form: "passportGrid", accept: "image/*", files: 1, title: { en: "Make a passport and ID photo print sheet", ar: "\u0625\u0646\u0634\u0627\u0621 \u0648\u0631\u0642\u0629 \u0637\u0628\u0627\u0639\u0629 \u0644\u0635\u0648\u0631 \u062C\u0648\u0627\u0632 \u0627\u0644\u0633\u0641\u0631 \u0648\u0627\u0644\u0647\u0648\u064A\u0629" }, description: { en: "Center-crop one local photo into 2 \xD7 2 in, 35 \xD7 45 mm, or 50 \xD7 70 mm photos, then arrange 1\u2013100 copies on 4 \xD7 6 in, 5 \xD7 7 in, A4, or US Letter PDF sheets. Spacing reduces automatically when needed; extra sheets may be generated. Limits: 64 MiB input, 40 megapixels and 50 PDF pages. Animated sources are exported as a still image. Face placement and official photo rules are not checked; print at 100% / Actual size. Processing stays in your browser.", ar: "\u0627\u0642\u0635 \u0635\u0648\u0631\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0645\u0646 \u0627\u0644\u0645\u0646\u062A\u0635\u0641 \u0625\u0644\u0649 \u0645\u0642\u0627\u0633 2 \xD7 2 \u0628\u0648\u0635\u0629 \u0623\u0648 35 \xD7 45 \u0645\u0645 \u0623\u0648 50 \xD7 70 \u0645\u0645\u060C \u0648\u0631\u062A\u0651\u0628 \u0645\u0646 \u0646\u0633\u062E\u0629 \u0625\u0644\u0649 100 \u0646\u0633\u062E\u0629 \u0639\u0644\u0649 \u0635\u0641\u062D\u0627\u062A PDF \u0628\u0645\u0642\u0627\u0633 4 \xD7 6 \u0623\u0648 5 \xD7 7 \u0628\u0648\u0635\u0629 \u0623\u0648 A4 \u0623\u0648 Letter \u0623\u0645\u0631\u064A\u0643\u064A. \u062A\u0642\u0644 \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629 \u0648\u0642\u062F \u062A\u064F\u0646\u0634\u0623 \u0635\u0641\u062D\u0627\u062A \u0625\u0636\u0627\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064840 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u064850 \u0635\u0641\u062D\u0629 PDF. \u062A\u064F\u0635\u062F\u0651\u0631 \u0627\u0644\u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0643\u0635\u0648\u0631\u0629 \u062B\u0627\u0628\u062A\u0629. \u0644\u0627 \u062A\u064F\u0641\u062D\u0635 \u0645\u0648\u0627\u0636\u0639 \u0627\u0644\u0648\u062C\u0647 \u0623\u0648 \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0631\u0633\u0645\u064A\u0629 \u0644\u0644\u0635\u0648\u0631\u061B \u0627\u0637\u0628\u0639 \u0639\u0646\u062F 100% / Actual size. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "image-to-ascii-art", group: "image-editing", op: "imageAscii", form: "imageAscii", accept: "image/*", files: 1, title: { en: "Convert an image to ASCII art", ar: "\u062A\u062D\u0648\u064A\u0644 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0631\u0633\u0645 ASCII" }, description: { en: "Convert a local image into downloadable monochrome text art. Choose 20\u2013240 character columns, a classic, block-shade or dot ramp, and normal or inverted brightness. Transparent pixels become white; output height follows the image aspect ratio with monospace correction. Limits: 64 MiB input, 40 megapixels and 2,000 text rows. Animation is not preserved; rendering depends on the viewer's monospace font. No upload.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0648\u0631\u0629 \u0645\u062D\u0644\u064A\u0629 \u0625\u0644\u0649 \u0631\u0633\u0645 \u0646\u0635\u064A \u0623\u062D\u0627\u062F\u064A \u0627\u0644\u0644\u0648\u0646 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0646\u0632\u064A\u0644. \u0627\u062E\u062A\u0631 \u0645\u0646 20 \u0625\u0644\u0649 240 \u0639\u0645\u0648\u062F\u064B\u0627 \u062D\u0631\u0641\u064A\u064B\u0627 \u0648\u0645\u062C\u0645\u0648\u0639\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 \u0623\u0648 \u0645\u0631\u0628\u0639\u0627\u062A \u062A\u0638\u0644\u064A\u0644 \u0623\u0648 \u0646\u0642\u0627\u0637\u060C \u0648\u0633\u0637\u0648\u0639\u064B\u0627 \u0639\u0627\u062F\u064A\u064B\u0627 \u0623\u0648 \u0645\u0639\u0643\u0648\u0633\u064B\u0627. \u062A\u0635\u0628\u062D \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0628\u064A\u0636\u0627\u0621\u060C \u0648\u064A\u062A\u0628\u0639 \u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0646\u0627\u062A\u062C \u0646\u0633\u0628\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u0639 \u062A\u0635\u062D\u064A\u062D \u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u062E\u0637 \u0623\u062D\u0627\u062F\u064A \u0627\u0644\u0645\u0633\u0627\u0641\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064840 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u06482000 \u0635\u0641 \u0646\u0635\u064A. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0648\u064A\u062A\u0623\u062B\u0631 \u0627\u0644\u0645\u0638\u0647\u0631 \u0628\u062E\u0637 \u0627\u0644\u0639\u0631\u0636 \u0623\u062D\u0627\u062F\u064A \u0627\u0644\u0645\u0633\u0627\u0641\u0629. \u0644\u0627 \u0631\u0641\u0639 \u0644\u0644\u0645\u0644\u0641." } },
    { id: "image-sprite-sheet-maker", group: "image-editing", op: "imageSpriteSheet", form: "spriteSheet", accept: "image/*", files: 2, title: { en: "Create a sprite sheet", ar: "\u0625\u0646\u0634\u0627\u0621 \u0648\u0631\u0642\u0629 \u0635\u0648\u0631 Sprite Sheet" }, description: { en: "Arrange 2\u201350 local images into a uniform grid and download a transparent or white PNG plus JSON filenames and cell coordinates. Set cell width and height, grid columns, spacing, and contain, center-crop or stretch behavior. Limits: 64 MiB per file, 128 MiB total input, 40 MP per image, 80 MP combined decoded pixels and 40 MP sheet output. Animation and metadata are not preserved; processing stays in the browser.", ar: "\u0631\u062A\u0651\u0628 \u0645\u0646 \u0635\u0648\u0631\u062A\u064A\u0646 \u0625\u0644\u0649 50 \u0635\u0648\u0631\u0629 \u0645\u062D\u0644\u064A\u0629 \u0641\u064A \u0634\u0628\u0643\u0629 \u0645\u0646\u062A\u0638\u0645\u0629\u060C \u0648\u0646\u0632\u0651\u0644 PNG \u0628\u062E\u0644\u0641\u064A\u0629 \u0634\u0641\u0627\u0641\u0629 \u0623\u0648 \u0628\u064A\u0636\u0627\u0621 \u0648\u0645\u0644\u0641 JSON \u0628\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0635\u0648\u0631 \u0648\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0627\u0644\u062E\u0644\u0627\u064A\u0627. \u0627\u062E\u062A\u0631 \u0639\u0631\u0636 \u0627\u0644\u062E\u0644\u064A\u0629 \u0648\u0627\u0631\u062A\u0641\u0627\u0639\u0647\u0627 \u0648\u0639\u062F\u062F \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0648\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0648\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0627\u062D\u062A\u0648\u0627\u0621 \u0623\u0648 \u0627\u0644\u0642\u0635 \u0627\u0644\u0645\u0631\u0643\u0632\u064A \u0623\u0648 \u0627\u0644\u062A\u0645\u062F\u064A\u062F. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0645\u0644\u0641\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u064840 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629\u060C \u064880 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u0641\u0643\u0648\u0643\u0629\u060C \u064840 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0646\u0627\u062A\u062C\u0629. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629\u061B \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "social-image-pack-maker", group: "image-editing", op: "imageSocialPack", form: "socialImagePack", accept: "image/*", files: 1, title: { en: "Create a social image size pack", ar: "\u0625\u0646\u0634\u0627\u0621 \u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0642\u0627\u0633\u0627\u062A \u0644\u0644\u0635\u0648\u0631 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A\u0629" }, description: { en: "Export nine generic square, vertical, wide, profile, cover, link-preview, thumbnail and banner PNG sizes from one local image. Choose cover, contain or stretch fitting and a background color. Presets are generic canvas sizes, not a guarantee of any platform's current publishing requirements. Limits: 64 MiB input, 20,000 px per side, 40 MP source and 128 MiB combined output. Animation and metadata are not preserved; processing stays in your browser.", ar: "\u0635\u062F\u0651\u0631 \u062A\u0633\u0639\u0629 \u0645\u0642\u0627\u0633\u0627\u062A PNG \u0639\u0627\u0645\u0629 \u0645\u0631\u0628\u0639\u0629 \u0648\u0631\u0623\u0633\u064A\u0629 \u0648\u0639\u0631\u064A\u0636\u0629 \u0648\u0635\u0648\u0631\u0629 \u0645\u0644\u0641 \u0634\u062E\u0635\u064A \u0648\u063A\u0644\u0627\u0641 \u0648\u0645\u0639\u0627\u064A\u0646\u0629 \u0631\u0627\u0628\u0637 \u0648\u0635\u0648\u0631\u0629 \u0645\u0635\u063A\u0631\u0629 \u0648\u0644\u0627\u0641\u062A\u0629 \u0645\u0646 \u0635\u0648\u0631\u0629 \u0645\u062D\u0644\u064A\u0629 \u0648\u0627\u062D\u062F\u0629. \u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0644\u0621 \u0645\u0639 \u0627\u0644\u0642\u0635 \u0623\u0648 \u0627\u0644\u0627\u062D\u062A\u0648\u0627\u0621 \u0623\u0648 \u0627\u0644\u062A\u0645\u062F\u064A\u062F \u0648\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629. \u0647\u0630\u0647 \u0645\u0642\u0627\u0633\u0627\u062A Canvas \u0639\u0627\u0645\u0629 \u0648\u0644\u0627 \u062A\u0636\u0645\u0646 \u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0646\u0634\u0631 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0644\u0623\u064A \u0645\u0646\u0635\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u064840 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0645\u0635\u062F\u0631\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0625\u062E\u0631\u0627\u062C. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629\u061B \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "image-to-base64", group: "image-editing", op: "imageToBase64", form: "imageBase64", accept: "image/*", files: 1, title: { en: "Convert an image to Base64", ar: "\u062A\u062D\u0648\u064A\u0644 \u0635\u0648\u0631\u0629 \u0625\u0644\u0649 Base64" }, description: { en: "Encode the exact local image bytes as Base64 text, an image data URL, or a standalone HTML page with an embedded image. The 8 MiB input limit keeps text output practical. Encoding is local; source animation and metadata remain unchanged in the encoded bytes.", ar: "\u062D\u0648\u0651\u0644 \u0628\u0627\u064A\u062A\u0627\u062A \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0643\u0645\u0627 \u0647\u064A \u0625\u0644\u0649 \u0646\u0635 Base64 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0644\u0635\u0648\u0631\u0629 \u0623\u0648 \u0635\u0641\u062D\u0629 HTML \u0645\u0633\u062A\u0642\u0644\u0629 \u062A\u062A\u0636\u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629. \u062D\u062F \u0627\u0644\u0625\u062F\u062E\u0627\u0644 8 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0639\u0645\u0644\u064A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C \u0636\u0645\u0646 \u062D\u062C\u0645 \u0639\u0645\u0644\u064A. \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0645\u062D\u0644\u064A \u0648\u062A\u0628\u0642\u0649 \u0627\u0644\u062D\u0631\u0643\u0629 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631 \u062F\u0627\u062E\u0644 \u0627\u0644\u0628\u0627\u064A\u062A\u0627\u062A \u0627\u0644\u0645\u0631\u0645\u0651\u0632\u0629." } },
    { id: "image-halftone-dots", group: "image-editing", op: "imageHalftone", form: "imageHalftone", accept: "image/*", files: 1, title: { en: "Create a dot-halftone image", ar: "\u0625\u0646\u0634\u0627\u0621 \u062A\u0623\u062B\u064A\u0631 \u062A\u0646\u0642\u064A\u0637 \u0647\u0627\u0641\u062A\u0648\u0646 \u0644\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Render a real dot-halftone PNG from image cell luminance, with adjustable 8\u201340 px spacing, dot color and paper color. Transparency is composited on the chosen paper tone. Local limits: 64 MiB input, 20,000 px per side, 8 MP source and 64 MiB output; animation and metadata are not preserved.", ar: "\u0623\u0646\u0634\u0626 \u0635\u0648\u0631\u0629 PNG \u0628\u062A\u0623\u062B\u064A\u0631 \u062A\u0646\u0642\u064A\u0637 \u0647\u0627\u0641\u062A\u0648\u0646 \u0641\u0639\u0644\u064A \u0627\u0639\u062A\u0645\u0627\u062F\u064B\u0627 \u0639\u0644\u0649 \u0633\u0637\u0648\u0639 \u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0635\u0648\u0631\u0629\u060C \u0645\u0639 \u0636\u0628\u0637 \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u064A\u0646 8 \u064840 \u0628\u0643\u0633\u0644 \u0648\u0644\u0648\u0646 \u0627\u0644\u0646\u0642\u0627\u0637 \u0648\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629. \u062A\u064F\u062F\u0645\u062C \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0645\u0639 \u0644\u0648\u0646 \u0627\u0644\u0648\u0631\u0642 \u0627\u0644\u0645\u062E\u062A\u0627\u0631. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u06488 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0645\u0635\u062F\u0631 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629." } },
    { id: "favicon-kit-generator", group: "image-editing", op: "imageFaviconKit", form: "none", accept: "image/*", files: 1, title: { en: "Generate a favicon and app icon kit", ar: "\u0625\u0646\u0634\u0627\u0621 \u062D\u0632\u0645\u0629 \u0623\u064A\u0642\u0648\u0646\u0627\u062A \u0644\u0644\u0645\u0648\u0642\u0639 \u0648\u0627\u0644\u062A\u0637\u0628\u064A\u0642" }, description: { en: "Create transparent 16, 32, 48, 180, 192 and 512 px PNG icons, a multi-resolution PNG-backed ICO, a sample webmanifest and HTML link tags in one ZIP. Source artwork is proportionally fitted with transparent padding. Limits: 64 MiB input, 20,000 px per side, 40 MP source and 64 MiB output. Processing stays in the browser; animation and metadata are not preserved.", ar: "\u0623\u0646\u0634\u0626 \u0623\u064A\u0642\u0648\u0646\u0627\u062A PNG \u0634\u0641\u0627\u0641\u0629 \u0628\u0645\u0642\u0627\u0633\u0627\u062A 16 \u064832 \u064848 \u0648180 \u0648192 \u0648512 \u0628\u0643\u0633\u0644\u060C \u0648\u0645\u0644\u0641 ICO \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u062F\u0642\u0627\u062A \u064A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 PNG\u060C \u0648\u0646\u0645\u0648\u0630\u062C webmanifest \u0648\u0648\u0633\u0648\u0645 HTML \u062F\u0627\u062E\u0644 ZIP \u0648\u0627\u062D\u062F. \u062A\u064F\u0644\u0627\u0626\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0646\u0633\u0628\u062A\u0647\u0627 \u0648\u062A\u064F\u0636\u0627\u0641 \u062D\u0648\u0627\u0641 \u0634\u0641\u0627\u0641\u0629 \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u064840 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0645\u0635\u062F\u0631 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629." } },
    { id: "image-color-vision-simulator", group: "image-editing", op: "imageColorVision", form: "none", accept: "image/*", files: 1, title: { en: "Simulate color-vision deficiency in an image", ar: "\u0645\u062D\u0627\u0643\u0627\u0629 \u0636\u0639\u0641 \u062A\u0645\u064A\u064A\u0632 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0641\u064A \u0635\u0648\u0631\u0629" }, description: { en: "Create separate PNG previews for protanopia, deuteranopia and tritanopia using full-severity RGB matrices. These are approximations, not medical tests or contrast checks. Limits: 64 MiB input, 20,000 px per side, 4 MP source and 64 MiB combined output. Alpha is preserved and processing stays in the browser.", ar: "\u0623\u0646\u0634\u0626 \u0645\u0639\u0627\u064A\u0646\u0627\u062A PNG \u0645\u0646\u0641\u0635\u0644\u0629 \u0644\u0645\u062D\u0627\u0643\u0627\u0629 protanopia \u0648deuteranopia \u0648tritanopia \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u0635\u0641\u0648\u0641\u0627\u062A RGB \u0628\u0623\u0642\u0635\u0649 \u0634\u062F\u0629. \u0627\u0644\u0645\u062D\u0627\u0643\u0627\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0648\u0644\u064A\u0633\u062A \u0641\u062D\u0635\u064B\u0627 \u0637\u0628\u064A\u064B\u0627 \u0623\u0648 \u0642\u064A\u0627\u0633\u064B\u0627 \u0644\u0644\u062A\u0628\u0627\u064A\u0646. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u06484 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0645\u0635\u062F\u0631 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0625\u062E\u0631\u0627\u062C. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "image-add-padding", group: "image-editing", op: "imagePadding", form: "imagePadding", accept: "image/*", files: 1, title: { en: "Add image padding", ar: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0633\u0627\u062D\u0629 \u062D\u0648\u0644 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Expand the canvas with a chosen background color and even padding.", ar: "\u0648\u0633\u0651\u0639 \u0645\u0633\u0627\u062D\u0629 Canvas \u0628\u0644\u0648\u0646 \u062E\u0644\u0641\u064A\u0629 \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0647\u0648\u0627\u0645\u0634 \u0645\u062A\u0633\u0627\u0648\u064A\u0629." } },
    { id: "image-tile-pattern", group: "image-editing", op: "imageTile", form: "imageTile", accept: "image/*", files: 1, title: { en: "Repeat an image as a tile pattern", ar: "\u062A\u0643\u0631\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0646\u0645\u0637 \u0645\u062A\u062A\u0627\u0628\u0639" }, description: { en: "Repeat a small image across a larger canvas to create a seamless tile pattern.", ar: "\u0643\u0631\u0651\u0631 \u0635\u0648\u0631\u0629 \u0635\u063A\u064A\u0631\u0629 \u0639\u0644\u0649 \u0645\u0633\u0627\u062D\u0629 \u0623\u0643\u0628\u0631 \u0644\u0625\u0646\u0634\u0627\u0621 \u0646\u0645\u0637 \u0645\u062A\u062A\u0627\u0628\u0639." } },
    { id: "image-batch-resize", group: "image-editing", op: "imageBatchResize", form: "imageBatch", accept: "image/*", files: 2, title: { en: "Resize and compress multiple images", ar: "\u062A\u063A\u064A\u064A\u0631 \u062D\u062C\u0645 \u0648\u0636\u063A\u0637 \u0639\u062F\u0629 \u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Resize and encode a batch of images as JPG, PNG, or WebP with selectable quality, transparency handling, and a ZIP download.", ar: "\u063A\u064A\u0651\u0631 \u062D\u062C\u0645 \u0645\u062C\u0645\u0648\u0639\u0629 \u0635\u0648\u0631 \u0648\u0627\u0636\u063A\u0637\u0647\u0627 \u0628\u0635\u064A\u063A\u0629 JPG \u0623\u0648 PNG \u0623\u0648 WebP \u0645\u0639 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062C\u0648\u062F\u0629 \u0648\u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u062A\u0646\u0632\u064A\u0644 ZIP." } },
    { id: "image-meme-maker", group: "image-editing", op: "imageMeme", form: "imageMeme", accept: "image/*", files: 1, title: { en: "Make an image meme", ar: "\u0625\u0646\u0634\u0627\u0621 \u0645\u064A\u0645 \u0645\u0646 \u0635\u0648\u0631\u0629" }, description: { en: "Add classic top and bottom caption text with a bold outline to an image.", ar: "\u0623\u0636\u0641 \u0639\u0628\u0627\u0631\u062A\u064A\u0646 \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0623\u0633\u0641\u0644\u0647\u0627 \u0628\u062E\u0637 \u0639\u0631\u064A\u0636 \u0648\u062D\u062F\u0648\u062F \u0648\u0627\u0636\u062D\u0629." } },
    { id: "photo-editor", group: "image-editing", op: "photoEditor", form: "none", accept: "image/*", files: 1, title: { en: "Photo Editor", ar: "\u0645\u062D\u0631\u0631 \u0627\u0644\u0635\u0648\u0631" }, description: { en: "Adjust brightness, contrast and saturation, apply a color effect, rotate or flip, resize, and export locally as PNG, JPG, or WebP.", ar: "\u0627\u0636\u0628\u0637 \u0627\u0644\u0633\u0637\u0648\u0639 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646 \u0648\u0627\u0644\u062A\u0634\u0628\u0639\u060C \u0648\u0637\u0628\u0651\u0642 \u062A\u0623\u062B\u064A\u0631\u064B\u0627 \u0644\u0648\u0646\u064A\u064B\u0627\u060C \u0648\u062F\u0648\u0651\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0648 \u0627\u0642\u0644\u0628\u0647\u0627 \u0648\u063A\u064A\u0651\u0631 \u062D\u062C\u0645\u0647\u0627\u060C \u062B\u0645 \u0635\u062F\u0651\u0631\u0647\u0627 \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0635\u064A\u063A\u0629 PNG \u0623\u0648 JPG \u0623\u0648 WebP." } },
    { id: "images-to-gif", group: "image-editing", op: "imagesToGif", form: "none", accept: "image/*", files: 2, title: { en: "Create a GIF from images", ar: "\u0625\u0646\u0634\u0627\u0621 GIF \u0645\u0646 \u0627\u0644\u0635\u0648\u0631" }, description: { en: "Arrange 2\u201350 equal-sized local images into an endlessly looping GIF. Choose a 40\u20135,000 ms frame duration; GIF timing rounds to 10 ms. Limits: 32 MiB per input, 128 MiB total, 5 million decoded pixels total, and 32 MiB output. Transparency is composited onto white; colors are reduced to a GIF palette; source animation and metadata are not preserved.", ar: "\u0631\u062A\u0651\u0628 \u0645\u0646 \u0635\u0648\u0631\u062A\u064A\u0646 \u0625\u0644\u0649 50 \u0635\u0648\u0631\u0629 \u0645\u062D\u0644\u064A\u0629 \u0645\u062A\u0633\u0627\u0648\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0641\u064A GIF \u064A\u062A\u0643\u0631\u0631 \u0628\u0644\u0627 \u0646\u0647\u0627\u064A\u0629. \u0627\u062E\u062A\u0631 \u0645\u062F\u0629 \u0625\u0637\u0627\u0631 \u0645\u0646 40 \u0625\u0644\u0649 5000 \u0645\u0644\u0644\u064A \u062B\u0627\u0646\u064A\u0629\u061B \u0648\u064A\u064F\u0642\u0631\u0651\u0628 \u062A\u0648\u0642\u064A\u062A GIF \u0625\u0644\u0649 10 \u0645\u0644\u0644\u064A \u062B\u0627\u0646\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 32 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0643\u0644 \u0625\u062F\u062E\u0627\u0644\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627\u060C \u06485 \u0645\u0644\u0627\u064A\u064A\u0646 \u0628\u0643\u0633\u0644 \u0645\u0641\u0643\u0648\u0643 \u0625\u062C\u0645\u0627\u0644\u064B\u0627\u060C \u064832 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0646\u0627\u062A\u062C. \u062A\u064F\u062F\u0645\u062C \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0628\u064A\u0636 \u0648\u062A\u064F\u0642\u0644\u0651\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0625\u0644\u0649 \u0644\u0648\u062D\u0629 GIF\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u062D\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u062F\u0631 \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A\u0647 \u0627\u0644\u0648\u0635\u0641\u064A\u0629." } },
    { id: "webcam-recorder", group: "video-editing", op: "webcamRecorder", form: "none", accept: "", files: 0, title: { en: "Webcam video recorder", ar: "\u062A\u0633\u062C\u064A\u0644 \u0641\u064A\u062F\u064A\u0648 \u0645\u0646 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627" }, description: { en: "Record a short video with camera and microphone in your browser, preview it and download WebM. Requires camera and microphone permission and browser MediaRecorder/WebM support. A timer targets 60 seconds; background throttling may delay stopping. Recording is processed locally.", ar: "\u0633\u062C\u0651\u0644 \u0645\u0642\u0637\u0639\u064B\u0627 \u0642\u0635\u064A\u0631\u064B\u0627 \u0628\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0648\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u060C \u0648\u0639\u0627\u064A\u0646\u0647 \u062B\u0645 \u0646\u0632\u0651\u0644\u0647 \u0628\u0635\u064A\u063A\u0629 WebM. \u064A\u062A\u0637\u0644\u0628 \u0625\u0630\u0646 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0648\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0648\u062F\u0639\u0645 MediaRecorder \u0648WebM. \u064A\u0633\u062A\u0647\u062F\u0641 \u0627\u0644\u0645\u0624\u0642\u062A 60 \u062B\u0627\u0646\u064A\u0629 \u0648\u0642\u062F \u064A\u062A\u0623\u062E\u0631 \u0627\u0644\u062A\u0648\u0642\u0641 \u0639\u0646\u062F \u062A\u0642\u064A\u064A\u062F \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0639\u0645\u0644 \u0627\u0644\u062E\u0644\u0641\u064A\u0629. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "video-metadata", group: "video-editing", op: "videoMetadata", form: "none", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Video metadata report", ar: "\u062A\u0642\u0631\u064A\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Inspect local video duration, dimensions, frame ratio, and available playback details.", ar: "\u0627\u0641\u062D\u0635 \u0645\u062F\u0629 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0623\u0628\u0639\u0627\u062F\u0647 \u0648\u0646\u0633\u0628\u0629 \u0627\u0644\u0625\u0637\u0627\u0631 \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0645\u062D\u0644\u064A\u064B\u0627." } },
    { id: "video-thumbnail", group: "video-editing", op: "videoThumbnail", form: "videoTime", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Capture a video thumbnail", ar: "\u0627\u0644\u062A\u0642\u0627\u0637 \u0635\u0648\u0631\u0629 \u0645\u0635\u063A\u0631\u0629 \u0645\u0646 \u0641\u064A\u062F\u064A\u0648" }, description: { en: "Extract a still frame from a chosen timestamp and save it as a PNG image.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0625\u0637\u0627\u0631\u064B\u0627 \u062B\u0627\u0628\u062A\u064B\u0627 \u0645\u0646 \u0648\u0642\u062A \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0627\u062D\u0641\u0638\u0647 \u0643\u0635\u0648\u0631\u0629 PNG." } },
    { id: "video-contact-sheet", group: "video-editing", op: "videoContact", form: "videoContact", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Create a video contact sheet", ar: "\u0625\u0646\u0634\u0627\u0621 \u0644\u0648\u062D\u0629 \u0645\u0639\u0627\u064A\u0646\u0629 \u0644\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Capture evenly spaced frames from a clip and arrange them on one preview sheet.", ar: "\u0627\u0644\u062A\u0642\u0637 \u0625\u0637\u0627\u0631\u0627\u062A \u0645\u0648\u0632\u0639\u0629 \u0628\u0627\u0646\u062A\u0638\u0627\u0645 \u0645\u0646 \u0627\u0644\u0645\u0642\u0637\u0639 \u0648\u0631\u062A\u0651\u0628\u0647\u0627 \u0641\u064A \u0644\u0648\u062D\u0629 \u0645\u0639\u0627\u064A\u0646\u0629 \u0648\u0627\u062D\u062F\u0629." } },
    { id: "video-scene-cuts", group: "video-editing", op: "videoSceneCuts", form: "videoSceneCuts", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Find likely scene changes in a video", ar: "\u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u062A\u063A\u064A\u0651\u0631\u0627\u062A \u0627\u0644\u0645\u0634\u0627\u0647\u062F \u0627\u0644\u0645\u062D\u062A\u0645\u0644\u0629 \u0641\u064A \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Compare low-resolution samples at a chosen 0.1\u201360 second interval and download a CSV of likely visual changes. This is a frame-difference heuristic, not exact cut detection; fades, flashes and camera motion can trigger results. Limits: 512 MiB, 30 minutes and 600 samples; intervals that would miss part of a video are rejected.", ar: "\u0642\u0627\u0631\u0646 \u0639\u064A\u0646\u0627\u062A \u0645\u0646\u062E\u0641\u0636\u0629 \u0627\u0644\u062F\u0642\u0629 \u0628\u0641\u0627\u0635\u0644 \u062A\u062E\u062A\u0627\u0631\u0647 \u0645\u0646 0.1 \u0625\u0644\u0649 60 \u062B\u0627\u0646\u064A\u0629 \u0648\u0646\u0632\u0651\u0644 CSV \u0628\u0627\u0644\u062A\u063A\u064A\u0651\u0631\u0627\u062A \u0627\u0644\u0645\u0631\u0626\u064A\u0629 \u0627\u0644\u0645\u062D\u062A\u0645\u0644\u0629. \u0647\u0630\u0627 \u062A\u0642\u062F\u064A\u0631 \u064A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0641\u0631\u0642 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0648\u0644\u064A\u0633 \u0643\u0634\u0641\u064B\u0627 \u062F\u0642\u064A\u0642\u064B\u0627 \u0644\u0644\u0642\u0637\u0648\u0639\u061B \u0648\u0642\u062F \u062A\u0638\u0647\u0631 \u0627\u0644\u062A\u0644\u0627\u0634\u064A\u0651\u0627\u062A \u0648\u0627\u0644\u0648\u0645\u0636\u0627\u062A \u0648\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0643\u0646\u062A\u0627\u0626\u062C. \u0627\u0644\u062D\u062F\u0648\u062F: 512 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064830 \u062F\u0642\u064A\u0642\u0629 \u0648600 \u0639\u064A\u0646\u0629\u061B \u0648\u064A\u064F\u0631\u0641\u0636 \u0627\u0644\u0641\u0627\u0635\u0644 \u0627\u0644\u0630\u064A \u0644\u0627 \u064A\u063A\u0637\u064A \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0643\u0627\u0645\u0644\u064B\u0627." } },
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
    { id: "video-logo-watermark", group: "video-editing", op: "videoImageWatermark", form: "videoImageWatermark", accept: "video/*,image/png,image/jpeg,.mp4,.webm,.mov,.m4v,.png,.jpg,.jpeg", files: 2, title: { en: "Add a logo watermark to video", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0628\u0634\u0639\u0627\u0631 \u0625\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Overlay a PNG or JPEG logo on every frame, choosing its position, width, and opacity. The clip is re-encoded locally as WebM; audio is retained when the browser can capture it. Limits: 512 MiB video, 25 MiB logo, 180 seconds, and 20 megapixels.", ar: "\u0623\u0636\u0641 \u0634\u0639\u0627\u0631\u064B\u0627 \u0628\u0635\u064A\u063A\u0629 PNG \u0623\u0648 JPEG \u0641\u0648\u0642 \u0643\u0644 \u0625\u0637\u0627\u0631\u060C \u0645\u0639 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0648\u0636\u0639 \u0648\u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629. \u064A\u064F\u0639\u0627\u062F \u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0645\u0642\u0637\u0639 \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0635\u064A\u063A\u0629 WebM\u061B \u0648\u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u062A \u0625\u0630\u0627 \u0627\u0633\u062A\u0637\u0627\u0639 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u062A\u0642\u0627\u0637\u0647. \u0627\u0644\u062D\u062F\u0648\u062F: 512 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0641\u064A\u062F\u064A\u0648\u060C \u064825 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0634\u0639\u0627\u0631\u060C \u0648180 \u062B\u0627\u0646\u064A\u0629\u060C \u064820 \u0645\u064A\u062C\u0627\u0628\u0643\u0633\u0644." } },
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
    { id: "audio-peak-normalizer", group: "audio-editing", op: "audioPeakNormalize", form: "audioPeakNormalize", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm", files: 1, title: { en: "Normalize audio peak level", ar: "\u062A\u0637\u0628\u064A\u0639 \u0630\u0631\u0648\u0629 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Apply linear sample-peak normalization to a chosen dBFS target and export 16-bit PCM WAV locally. This is peak normalization, not LUFS or perceived-loudness normalization. Supports mono/stereo audio up to 30 minutes, 100 MiB input and 256 MiB output; requires browser decoding support.", ar: "\u0637\u0628\u0651\u0642 \u062A\u0637\u0628\u064A\u0639\u064B\u0627 \u062E\u0637\u064A\u064B\u0627 \u0644\u0642\u0645\u0629 \u0627\u0644\u0625\u0634\u0627\u0631\u0629 \u0625\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 dBFS \u062A\u062E\u062A\u0627\u0631\u0647 \u0648\u0635\u062F\u0651\u0631 WAV \u0628\u0635\u064A\u063A\u0629 PCM \u200F16-bit \u0645\u062D\u0644\u064A\u064B\u0627. \u0647\u0630\u0627 \u062A\u0637\u0628\u064A\u0639 \u0644\u0644\u0630\u0631\u0648\u0629 \u0648\u0644\u064A\u0633 LUFS \u0623\u0648 \u062A\u0637\u0628\u064A\u0639\u064B\u0627 \u0644\u0634\u062F\u0629 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0645\u062D\u0633\u0648\u0633\u0629. \u064A\u062F\u0639\u0645 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0623\u062D\u0627\u062F\u064A \u0648\u0627\u0644\u0627\u0633\u062A\u0631\u064A\u0648 \u062D\u062A\u0649 30 \u062F\u0642\u064A\u0642\u0629\u060C \u0648100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648256 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C\u061B \u0648\u064A\u062A\u0637\u0644\u0628 \u062F\u0639\u0645 \u0641\u0643 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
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
    { id: "screen-recorder", group: "video-editing", op: "screenRecorder", form: "none", accept: "", files: 0, title: { en: "Screen recorder", ar: "\u0645\u0633\u062C\u0644 \u0627\u0644\u0634\u0627\u0634\u0629" }, description: { en: "Capture a screen, window, or browser tab locally as a WebM recording for up to 60 seconds. System audio is shown only when the browser actually returns an audio track; no upload or server is used.", ar: "\u0627\u0644\u062A\u0642\u0637 \u0634\u0627\u0634\u0629 \u0623\u0648 \u0646\u0627\u0641\u0630\u0629 \u0623\u0648 \u062A\u0628\u0648\u064A\u0628\u064B\u0627 \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0635\u064A\u063A\u0629 WebM \u0644\u0645\u062F\u0629 \u062A\u0635\u0644 \u0625\u0644\u0649 60 \u062B\u0627\u0646\u064A\u0629. \u064A\u064F\u0639\u0631\u0636 \u0635\u0648\u062A \u0627\u0644\u0646\u0638\u0627\u0645 \u0641\u0642\u0637 \u0639\u0646\u062F\u0645\u0627 \u064A\u0639\u064A\u062F \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0633\u0627\u0631\u064B\u0627 \u0635\u0648\u062A\u064A\u064B\u0627 \u0641\u0639\u0644\u064A\u064B\u0627\u061B \u062F\u0648\u0646 \u0631\u0641\u0639 \u0623\u0648 \u062E\u0627\u062F\u0645." } },
    { id: "resume-generator", group: "generators", op: "resumeGenerator", form: "resumeGenerator", accept: "", files: 0, title: { en: "Printable resume generator", ar: "\u0645\u0648\u0644\u062F \u0633\u064A\u0631\u0629 \u0630\u0627\u062A\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629" }, description: { en: "Build a simple resume draft as printable HTML with contact, experience, education, and skills sections.", ar: "\u0623\u0646\u0634\u0626 \u0645\u0633\u0648\u062F\u0629 \u0633\u064A\u0631\u0629 \u0630\u0627\u062A\u064A\u0629 \u0628\u0633\u064A\u0637\u0629 \u0628\u0635\u064A\u063A\u0629 HTML \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629\u060C \u062A\u0634\u0645\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0648\u0627\u0644\u062E\u0628\u0631\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0648\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A." } },
    { id: "ai-image-upscaler", group: "image-editing", op: "imageUpscale", form: "none", accept: "image/*,.jpg,.jpeg,.png,.webp", files: 1, title: { en: "AI image upscaler (2\xD7)", ar: "\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0635\u0648\u0631 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A (2\xD7)" }, description: { en: "Upscale a supported image by 2\xD7 with an ESRGAN model running locally in your browser; the first use downloads the model. Limited to 20 MB and 4096 px output dimensions.", ar: "\u0643\u0628\u0651\u0631 \u0635\u0648\u0631\u0629 \u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 \u0627\u0644\u0636\u0639\u0641 \u0628\u0646\u0645\u0648\u0630\u062C ESRGAN \u064A\u0639\u0645\u0644 \u0645\u062D\u0644\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u064A\u064F\u0646\u0632\u0651\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0639\u0646\u062F \u0623\u0648\u0644 \u0627\u0633\u062A\u062E\u062F\u0627\u0645. \u0627\u0644\u062D\u062F 20 \u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A \u06484096 \u0628\u0643\u0633\u0644 \u0644\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "speech-to-text", group: "audio-editing", op: "speechToText", form: "none", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm,.flac", files: 1, title: { en: "Speech to text with subtitles", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0643\u0644\u0627\u0645 \u0625\u0644\u0649 \u0646\u0635 \u0648\u062A\u0631\u062C\u0645\u0629 \u0646\u0635\u064A\u0629" }, description: { en: "Transcribe Arabic, English, and other supported speech locally with Whisper tiny, then download timestamped SRT and VTT subtitles. First use downloads the public model; review the machine-generated transcript.", ar: "\u0641\u0631\u0651\u063A \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u0644\u063A\u0627\u062A \u0623\u062E\u0631\u0649 \u064A\u062F\u0639\u0645\u0647\u0627 Whisper tiny \u0645\u062D\u0644\u064A\u064B\u0627\u060C \u062B\u0645 \u0646\u0632\u0651\u0644 \u062A\u0631\u062C\u0645\u0629 \u0646\u0635\u064A\u0629 \u0645\u0624\u0642\u062A\u0629 \u0628\u0635\u064A\u063A\u062A\u064A SRT \u0648VTT. \u064A\u0646\u0632\u0651\u0644 \u0623\u0648\u0644 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0639\u0627\u0645\u061B \u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u0641\u0631\u064A\u063A \u0627\u0644\u0622\u0644\u064A." } },
    { id: "pdf-protect-password", group: "documents", op: "pdfProtect", form: "pdfProtect", accept: "application/pdf,.pdf", files: 1, title: { en: "Protect PDF with a password", ar: "\u062D\u0645\u0627\u064A\u0629 PDF \u0628\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631" }, description: { en: "Encrypt a PDF locally with AES-256 and a password you choose. Rewriting a PDF may invalidate existing digital signatures.", ar: "\u0634\u0641\u0651\u0631 \u0645\u0644\u0641 PDF \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 AES-256 \u0648\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062A\u062E\u062A\u0627\u0631\u0647\u0627. \u0642\u062F \u062A\u0624\u062F\u064A \u0625\u0639\u0627\u062F\u0629 \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0644\u0641 \u0625\u0644\u0649 \u0625\u0628\u0637\u0627\u0644 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629." } },
    { id: "pdf-unlock-password", group: "documents", op: "pdfUnlock", form: "pdfUnlock", accept: "application/pdf,.pdf", files: 1, title: { en: "Unlock a PDF with its password", ar: "\u0641\u062A\u062D PDF \u0628\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631\u0647" }, description: { en: "Remove PDF encryption locally after you enter the correct password. Rewriting a PDF may invalidate existing digital signatures.", ar: "\u0623\u0632\u0644 \u062A\u0634\u0641\u064A\u0631 PDF \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0639\u062F \u0625\u062F\u062E\u0627\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u0635\u062D\u064A\u062D\u0629. \u0642\u062F \u062A\u0624\u062F\u064A \u0625\u0639\u0627\u062F\u0629 \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0644\u0641 \u0625\u0644\u0649 \u0625\u0628\u0637\u0627\u0644 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629." } },
    { id: "pdf-visual-signature", group: "documents", op: "pdfSign", form: "none", accept: "", files: 0, title: { en: "Add a visual signature to PDF", ar: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0648\u0642\u064A\u0639 \u0645\u0631\u0626\u064A \u0625\u0644\u0649 PDF" }, description: { en: "Place a typed visual signature on a selected page and download a new PDF. This is an image, not a cryptographic digital signature. Limits: 25 MB and 200 pages; encrypted PDFs are unsupported.", ar: "\u0636\u0639 \u062A\u0648\u0642\u064A\u0639\u064B\u0627 \u0646\u0635\u064A\u064B\u0627 \u0645\u0631\u0626\u064A\u064B\u0627 \u0639\u0644\u0649 \u0635\u0641\u062D\u0629 \u0645\u062D\u062F\u062F\u0629 \u0648\u0646\u0632\u0651\u0644 PDF \u062C\u062F\u064A\u062F\u064B\u0627. \u0647\u0630\u0627 \u0627\u0644\u062A\u0648\u0642\u064A\u0639 \u0635\u0648\u0631\u0629 \u0648\u0644\u064A\u0633 \u062A\u0648\u0642\u064A\u0639\u064B\u0627 \u0631\u0642\u0645\u064A\u064B\u0627 \u0645\u0634\u0641\u0651\u0631\u064B\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: 25 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0648200 \u0635\u0641\u062D\u0629\u061B \u0644\u0627 \u062A\u062F\u0639\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0634\u0641\u0651\u0631\u0629." } },
    { id: "video-extract-frames", group: "video-editing", op: "videoExtractFrames", form: "videoFrames", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Extract video frames at intervals", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0639\u0644\u0649 \u0641\u0648\u0627\u0635\u0644" }, description: { en: "Save timestamped PNG frames from a local video at a chosen interval. Limits: 512 MB, 30 minutes, 120 frames, 4096 px per side and 64 MB combined output.", ar: "\u0627\u062D\u0641\u0638 \u0625\u0637\u0627\u0631\u0627\u062A PNG \u0645\u0624\u0631\u062E\u0629 \u0645\u0646 \u0641\u064A\u062F\u064A\u0648 \u0645\u062D\u0644\u064A \u0639\u0644\u0649 \u0641\u0627\u0635\u0644 \u062A\u062E\u062A\u0627\u0631\u0647. \u0627\u0644\u062D\u062F\u0648\u062F: 512 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A\u060C \u064830 \u062F\u0642\u064A\u0642\u0629\u060C \u0648120 \u0625\u0637\u0627\u0631\u064B\u0627\u060C \u06484096 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "subtitle-shifter-resync", group: "video-editing", op: "subtitleShiftResync", form: "subtitleShift", accept: ".srt,.vtt,text/vtt,application/x-subrip,text/plain", files: 1, title: { en: "Shift and resync SRT/VTT subtitles", ar: "\u0625\u0632\u0627\u062D\u0629 \u0648\u0636\u0628\u0637 \u062A\u0648\u0642\u064A\u062A \u062A\u0631\u062C\u0645\u0627\u062A SRT \u0648VTT" }, description: { en: "Shift subtitle cue times, resync common frame-rate pairs, optionally repair overlaps or remove standalone bracketed SDH captions, and flag fast-reading cues. Processing is local; limits: 10 MiB and 10,000 cues.", ar: "\u063A\u064A\u0651\u0631 \u062A\u0648\u0642\u064A\u062A \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u062A\u0631\u062C\u0645\u0629\u060C \u0648\u0627\u0636\u0628\u0637 \u0623\u0632\u0648\u0627\u062C\u064B\u0627 \u0634\u0627\u0626\u0639\u0629 \u0645\u0646 \u0645\u0639\u062F\u0644\u0627\u062A \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A\u060C \u0648\u0623\u0635\u0644\u062D \u0627\u0644\u062A\u062F\u0627\u062E\u0644\u0627\u062A \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u064B\u0627 \u0623\u0648 \u0623\u0632\u0644 \u0623\u0648\u0635\u0627\u0641 SDH \u0627\u0644\u0645\u0646\u0641\u0635\u0644\u0629 \u0628\u064A\u0646 \u0623\u0642\u0648\u0627\u0633\u060C \u0648\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0641\u064A \u0627\u0644\u0642\u0631\u0627\u0621\u0629. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 10 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810,000 \u0645\u0642\u0637\u0639." } },
    { id: "html-to-text", group: "documents", op: "htmlToText", form: "none", accept: ".html,.htm,text/html,application/xhtml+xml", files: 1, title: { en: "Extract plain text from HTML", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0627\u062F\u064A \u0645\u0646 HTML" }, description: { en: "Extract readable text from an HTML file and save it as TXT. Scripts, styles and page layout are removed; visible link text remains.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0642\u0631\u0648\u0621 \u0645\u0646 \u0645\u0644\u0641 HTML \u0648\u0627\u062D\u0641\u0638\u0647 \u0628\u0635\u064A\u063A\u0629 TXT. \u062A\u064F\u062D\u0630\u0641 \u0627\u0644\u0634\u064A\u0641\u0631\u0627\u062A \u0648\u0627\u0644\u0623\u0646\u0645\u0627\u0637 \u0648\u062A\u0646\u0633\u064A\u0642\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0629\u060C \u0645\u0639 \u0627\u0644\u0625\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0646\u0635\u0648\u0635 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0638\u0627\u0647\u0631\u0629." } },
    { id: "html-to-markdown", group: "documents", op: "htmlToMarkdown", form: "none", accept: ".html,.htm,text/html,application/xhtml+xml", files: 1, title: { en: "Convert HTML to Markdown", ar: "\u062A\u062D\u0648\u064A\u0644 HTML \u0625\u0644\u0649 Markdown" }, description: { en: "Convert common headings, paragraphs, emphasis, code, lists and table rows to Markdown. Scripts and styles are removed; links become visible text without URLs.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0648\u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0648\u0627\u0644\u0634\u0641\u0631\u0629 \u0648\u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0648\u0635\u0641\u0648\u0641 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0625\u0644\u0649 Markdown. \u062A\u064F\u062D\u0630\u0641 \u0627\u0644\u0634\u064A\u0641\u0631\u0627\u062A \u0648\u0627\u0644\u0623\u0646\u0645\u0627\u0637\u060C \u0648\u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0625\u0644\u0649 \u0646\u0635\u0647\u0627 \u0627\u0644\u0638\u0627\u0647\u0631 \u062F\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646\u0647\u0627." } },
    { id: "rtf-to-html", group: "documents", op: "rtfToHtml", form: "none", accept: ".rtf,application/rtf,text/rtf", files: 1, title: { en: "Convert RTF text to HTML", ar: "\u062A\u062D\u0648\u064A\u0644 \u0646\u0635 RTF \u0625\u0644\u0649 HTML" }, description: { en: "Convert basic RTF text, including common Unicode escapes, into a simple HTML document. Advanced layout and embedded objects are not retained.", ar: "\u062D\u0648\u0651\u0644 \u0646\u0635 RTF \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u060C \u0628\u0645\u0627 \u0641\u064A\u0647 \u062A\u0633\u0644\u0633\u0644\u0627\u062A Unicode \u0627\u0644\u0634\u0627\u0626\u0639\u0629\u060C \u0625\u0644\u0649 \u0645\u0633\u062A\u0646\u062F HTML \u0628\u0633\u064A\u0637. \u0644\u0627 \u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0645\u062A\u0642\u062F\u0645 \u0623\u0648 \u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629." } },
    { id: "txt-to-html", group: "documents", op: "txtToHtml", form: "none", accept: ".txt,text/plain", files: 1, title: { en: "Convert plain text to HTML", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0627\u062F\u064A \u0625\u0644\u0649 HTML" }, description: { en: "Turn each line of a TXT file into an HTML paragraph, escaping markup characters so the text is displayed rather than interpreted as code.", ar: "\u062D\u0648\u0651\u0644 \u0643\u0644 \u0633\u0637\u0631 \u0641\u064A \u0645\u0644\u0641 TXT \u0625\u0644\u0649 \u0641\u0642\u0631\u0629 HTML\u060C \u0645\u0639 \u062A\u0647\u0631\u064A\u0628 \u0631\u0645\u0648\u0632 \u0627\u0644\u0648\u0633\u0648\u0645 \u0643\u064A \u064A\u0638\u0647\u0631 \u0627\u0644\u0646\u0635 \u0643\u0645\u0627 \u0647\u0648 \u0648\u0644\u0627 \u064A\u064F\u0641\u0633\u0631 \u0643\u0634\u064A\u0641\u0631\u0629." } },
    { id: "markdown-to-html", group: "documents", op: "markdownToHtml", form: "none", accept: ".md,.markdown,text/markdown,text/plain", files: 1, title: { en: "Convert Markdown to safe HTML", ar: "\u062A\u062D\u0648\u064A\u0644 Markdown \u0625\u0644\u0649 HTML \u0622\u0645\u0646" }, description: { en: "Convert supported headings, paragraphs, lists, emphasis and code to a standalone HTML file. Raw HTML is escaped; links, tables and images are not supported.", ar: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0648\u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0648\u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0648\u0627\u0644\u0634\u0641\u0631\u0629 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0625\u0644\u0649 \u0645\u0644\u0641 HTML \u0645\u0633\u062A\u0642\u0644. \u064A\u064F\u0639\u0631\u0636 HTML \u0627\u0644\u062E\u0627\u0645 \u0643\u0646\u0635\u061B \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0648\u0627\u0644\u0635\u0648\u0631 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629." } },
    { id: "rtf-to-text", group: "documents", op: "rtfToText", form: "none", accept: ".rtf,application/rtf,text/rtf", files: 1, title: { en: "Extract text from RTF", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0646\u0635 \u0645\u0646 RTF" }, description: { en: "Extract basic RTF text and paragraph breaks to TXT, including common Unicode escapes. Advanced formatting and embedded objects are discarded.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0646\u0635 RTF \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0648\u0641\u0648\u0627\u0635\u0644 \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0625\u0644\u0649 TXT\u060C \u0645\u0639 \u062F\u0639\u0645 \u062A\u0633\u0644\u0633\u0644\u0627\u062A Unicode \u0627\u0644\u0634\u0627\u0626\u0639\u0629. \u064A\u064F\u062D\u0630\u0641 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0645\u062A\u0642\u062F\u0645 \u0648\u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629." } },
    { id: "pdf-to-markdown", group: "documents", op: "pdfToMarkdown", form: "none", accept: "application/pdf,.pdf", files: 1, title: { en: "Export selectable PDF text to Markdown", ar: "\u062A\u0635\u062F\u064A\u0631 \u0646\u0635 PDF \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0625\u0644\u0649 Markdown" }, description: { en: "Export selectable text with page headings and fenced text blocks. Images and page layout are not reconstructed, scanned pages need OCR, and reading order may vary. Limits: 64 MiB, 10,000 pages and 4,000,000 UTF-16 units.", ar: "\u0635\u062F\u0651\u0631 \u0627\u0644\u0646\u0635 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u062F\u064A\u062F \u0645\u0639 \u0639\u0646\u0627\u0648\u064A\u0646 \u0644\u0644\u0635\u0641\u062D\u0627\u062A \u0648\u0643\u062A\u0644 \u0646\u0635\u064A\u0629 \u0645\u062D\u0627\u0637\u0629 \u0628\u0633\u064A\u0627\u062C. \u0644\u0627 \u062A\u064F\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631 \u0623\u0648 \u062A\u062E\u0637\u064A\u0637\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A\u061B \u062A\u062D\u062A\u0627\u062C \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0645\u0633\u0648\u062D\u0629 \u0625\u0644\u0649 OCR \u0648\u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064810,000 \u0635\u0641\u062D\u0629 \u06484,000,000 \u0648\u062D\u062F\u0629 UTF-16." } },
    { id: "rtf-to-docx", group: "documents", op: "rtfToDocx", form: "none", accept: ".rtf,application/rtf,text/rtf", files: 1, title: { en: "Convert basic RTF text to DOCX", ar: "\u062A\u062D\u0648\u064A\u0644 \u0646\u0635 RTF \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0625\u0644\u0649 DOCX" }, description: { en: "Export basic RTF text and paragraph breaks as editable DOCX, including common Unicode escapes. Advanced formatting and embedded objects are not retained.", ar: "\u0635\u062F\u0651\u0631 \u0646\u0635 RTF \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0648\u0641\u0648\u0627\u0635\u0644 \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0625\u0644\u0649 DOCX \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0631\u064A\u0631\u060C \u0645\u0639 \u062F\u0639\u0645 \u062A\u0633\u0644\u0633\u0644\u0627\u062A Unicode \u0627\u0644\u0634\u0627\u0626\u0639\u0629. \u0644\u0627 \u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0645\u062A\u0642\u062F\u0645 \u0623\u0648 \u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629." } },
    { id: "image-batch-watermark", group: "image-editing", op: "imageBatchWatermark", form: "imageWatermarkBatch", accept: "image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif", files: 2, title: { en: "Add a watermark to images in batch", ar: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0626\u064A\u0629 \u0625\u0644\u0649 \u0627\u0644\u0635\u0648\u0631 \u062F\u0641\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Add customizable text watermarks to multiple images locally and download PNG copies. Limits: 100 images, 64 MiB per image, 128 MiB total input/output, 10,000 px per side and 40 megapixels per image.", ar: "\u0623\u0636\u0641 \u0639\u0644\u0627\u0645\u0627\u062A \u0645\u0627\u0626\u064A\u0629 \u0646\u0635\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062E\u0635\u064A\u0635 \u0625\u0644\u0649 \u0635\u0648\u0631 \u0645\u062A\u0639\u062F\u062F\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0646\u0632\u0651\u0644 \u0646\u0633\u062E PNG. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0635\u0648\u0631\u0629\u060C \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0635\u0648\u0631\u0629\u060C \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0625\u062E\u0631\u0627\u062C\u060C \u064810,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628\u060C \u064840 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0644\u0635\u0648\u0631\u0629." } },
    { id: "pdf-booklet", group: "documents", op: "pdfBooklet", form: "pdfBooklet", accept: "application/pdf,.pdf", files: 1, title: { en: "Make a printable PDF booklet", ar: "\u0625\u0646\u0634\u0627\u0621 \u0643\u062A\u064A\u0628 PDF \u0644\u0644\u0637\u0628\u0627\u0639\u0629" }, description: { en: "Reorder PDF pages into two-page spreads for duplex printing and folding, adding blank pages so the total is a multiple of four. Choose A4 or Letter paper. Links, annotations, forms, bookmarks, and digital signatures are not preserved. Limits: 64 MiB, 1,000 pages and 64 MiB output.", ar: "\u0623\u0639\u062F \u062A\u0631\u062A\u064A\u0628 \u0635\u0641\u062D\u0627\u062A PDF \u0641\u064A \u0645\u0644\u0627\u0632\u0645 \u0645\u0646 \u0635\u0641\u062D\u062A\u064A\u0646 \u0644\u0644\u0637\u0628\u0627\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0648\u062C\u0647\u064A\u0646 \u0648\u0627\u0644\u0637\u064A\u060C \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u0635\u0641\u062D\u0627\u062A \u0641\u0627\u0631\u063A\u0629 \u0644\u064A\u0635\u0628\u062D \u0627\u0644\u0639\u062F\u062F \u0645\u0646 \u0645\u0636\u0627\u0639\u0641\u0627\u062A \u0623\u0631\u0628\u0639\u0629. \u0627\u062E\u062A\u0631 \u0648\u0631\u0642 A4 \u0623\u0648 Letter. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0623\u0648 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0623\u0648 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0623\u0648 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0645\u0631\u062C\u0639\u064A\u0629 \u0623\u0648 \u0627\u0644\u062A\u0648\u0642\u064A\u0639\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u06481,000 \u0635\u0641\u062D\u0629 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "pdf-to-long-image", group: "documents", op: "pdfToLongImage", form: "pdfLongImage", accept: "application/pdf,.pdf", files: 1, title: { en: "Stitch PDF pages into one long image", ar: "\u062F\u0645\u062C \u0635\u0641\u062D\u0627\u062A PDF \u0641\u064A \u0635\u0648\u0631\u0629 \u0637\u0648\u064A\u0644\u0629 \u0648\u0627\u062D\u062F\u0629" }, description: { en: "Render up to 30 PDF pages as one vertically stitched PNG at a width you choose. Encrypted PDFs are unsupported. The output is a raster image, not searchable text. Limits: 64 MiB input, 2,400 px width, 32,767 px height, 30 megapixels and 32 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u062D\u062A\u0649 30 \u0635\u0641\u062D\u0629 PDF \u0625\u0644\u0649 \u0635\u0648\u0631\u0629 PNG \u0648\u0627\u062D\u062F\u0629 \u0637\u0648\u064A\u0644\u0629 \u0631\u0623\u0633\u064A\u064B\u0627 \u0628\u0639\u0631\u0636 \u062A\u062E\u062A\u0627\u0631\u0647. \u0644\u0627 \u062A\u062F\u0639\u0645 \u0645\u0644\u0641\u0627\u062A PDF \u0627\u0644\u0645\u0634\u0641\u0651\u0631\u0629. \u0627\u0644\u0646\u0627\u062A\u062C \u0635\u0648\u0631\u0629 \u0646\u0642\u0637\u064A\u0629 \u0648\u0644\u064A\u0633 \u0646\u0635\u064B\u0627 \u0642\u0627\u0628\u0644\u064B\u0627 \u0644\u0644\u0628\u062D\u062B. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644\u060C \u0648\u0639\u0631\u0636 2,400 \u0628\u0643\u0633\u0644\u060C \u0648\u0627\u0631\u062A\u0641\u0627\u0639 32,767 \u0628\u0643\u0633\u0644\u060C \u064830 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u064832 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "image-color-palette", group: "image-editing", op: "imagePalette", form: "none", accept: "image/*", files: 1, title: { en: "Extract an image color palette", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0644\u0648\u062D\u0629 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Sample up to one million browser-decoded pixels to estimate the eight most common image colors, preview swatches, and download CSS variables or JSON. Transparency is composited over white; animated frames are not analyzed separately. Limits: 64 MiB and 100 megapixels.", ar: "\u062D\u0644\u0651\u0644 \u0645\u0627 \u064A\u0635\u0644 \u0625\u0644\u0649 \u0645\u0644\u064A\u0648\u0646 \u0628\u0643\u0633\u0644 \u0645\u0641\u0643\u0648\u0643 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u062A\u0642\u062F\u064A\u0631 \u0623\u0643\u062B\u0631 \u062B\u0645\u0627\u0646\u064A\u0629 \u0623\u0644\u0648\u0627\u0646 \u0634\u064A\u0648\u0639\u064B\u0627 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629\u060C \u0645\u0639 \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0639\u064A\u0646\u0627\u062A \u0648\u062A\u0646\u0632\u064A\u0644 \u0645\u062A\u063A\u064A\u0631\u0627\u062A CSS \u0623\u0648 JSON. \u062A\u064F\u062F\u0645\u062C \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0628\u064A\u0636 \u0648\u0644\u0627 \u062A\u064F\u062D\u0644\u0644 \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u0646\u0641\u0631\u062F\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644." } },
    { id: "image-redact", group: "image-editing", op: "imageRedact", form: "none", accept: "image/*", files: 1, title: { en: "Redact selected parts of an image", ar: "\u0625\u062E\u0641\u0627\u0621 \u0623\u062C\u0632\u0627\u0621 \u0645\u062D\u062F\u062F\u0629 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Drag to cover multiple image regions with opaque color blocks, then download a locally generated PNG. The output is re-encoded and does not preserve source metadata or animation. Review the result before sharing. Limits: 64 MiB, 20,000 px per side, 100 megapixels, and 100 redactions.", ar: "\u0627\u0633\u062D\u0628 \u0644\u062A\u063A\u0637\u064A\u0629 \u0645\u0646\u0627\u0637\u0642 \u0645\u062A\u0639\u062F\u062F\u0629 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0643\u062A\u0644 \u0645\u0639\u062A\u0645\u0629 \u062B\u0645 \u0646\u0632\u0651\u0644 PNG \u064A\u064F\u0646\u0634\u0623 \u0645\u062D\u0644\u064A\u064B\u0627. \u064A\u064F\u0639\u0627\u062F \u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0646\u0627\u062A\u062C \u0648\u0644\u0627 \u064A\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0623\u0648 \u0627\u0644\u062D\u0631\u0643\u0629 \u0645\u0646 \u0627\u0644\u0645\u0635\u062F\u0631. \u0631\u0627\u062C\u0639 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0642\u0628\u0644 \u0645\u0634\u0627\u0631\u0643\u062A\u0647\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u0648100 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0648100 \u0645\u0646\u0637\u0642\u0629 \u062A\u063A\u0637\u064A\u0629." } },
    { id: "epub-to-text", group: "documents", op: "epubToText", form: "none", accept: ".epub,application/epub+zip", files: 1, title: { en: "EPUB to plain text", ar: "\u062A\u062D\u0648\u064A\u0644 EPUB \u0625\u0644\u0649 \u0646\u0635 \u0639\u0627\u062F\u064A" }, description: { en: "Extract chapter text from an EPUB in its declared reading order and download a plain-text file. It follows the OPF spine; images, styling, page layout and embedded files are not retained. Local limits: 50 MiB input, 200 ZIP entries, 200 MiB aggregate expanded archive, 25 MiB per entry, 100 spine items and 25 MiB output.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0646\u0635 \u0627\u0644\u0641\u0635\u0648\u0644 \u0645\u0646 EPUB \u062D\u0633\u0628 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u062D\u062F\u062F \u0648\u0646\u0632\u0651\u0644\u0647 \u0643\u0645\u0644\u0641 \u0646\u0635\u064A. \u064A\u062A\u0628\u0639 \u062A\u0631\u062A\u064A\u0628 OPF spine\u061B \u0648\u0644\u0627 \u064A\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0648\u0631 \u0623\u0648 \u0627\u0644\u0623\u0646\u0645\u0627\u0637 \u0623\u0648 \u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0623\u0648 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 50 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648200 \u0645\u062F\u062E\u0644 ZIP \u0648200 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0641\u0643 \u0627\u0644\u0636\u063A\u0637 \u064825 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0645\u062F\u062E\u0644 \u0627\u0644\u0648\u0627\u062D\u062F \u0648100 \u0639\u0646\u0635\u0631 \u0641\u064A \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u064825 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "csv-to-jsonl", group: "spreadsheets", op: "csvToJsonl", form: "none", accept: ".csv,.tsv,text/csv,text/tab-separated-values", files: 1, title: { en: "CSV or TSV to JSONL", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0623\u0648 TSV \u0625\u0644\u0649 JSONL" }, description: { en: "Convert table rows to one JSON object per line. The first row becomes unique field names; repeated or blank headings are normalized. Cell values remain text. Local limits: 64 MiB input, 100,000 records, 512 columns and 64 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0635\u0641\u0648\u0641 \u0627\u0644\u062C\u062F\u0648\u0644 \u0625\u0644\u0649 \u0643\u0627\u0626\u0646 JSON \u0648\u0627\u062D\u062F \u0641\u064A \u0643\u0644 \u0633\u0637\u0631. \u064A\u062A\u062D\u0648\u0644 \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0625\u0644\u0649 \u0623\u0633\u0645\u0627\u0621 \u062D\u0642\u0648\u0644 \u0641\u0631\u064A\u062F\u0629\u060C \u0648\u062A\u064F\u0648\u062D\u0651\u062F \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u0623\u0648 \u0627\u0644\u0641\u0627\u0631\u063A\u0629. \u062A\u0628\u0642\u0649 \u0627\u0644\u0642\u064A\u0645 \u0646\u0635\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648100,000 \u0633\u062C\u0644 \u0648512 \u0639\u0645\u0648\u062F\u064B\u0627 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "jsonl-to-csv", group: "spreadsheets", op: "jsonlToCsv", form: "none", accept: ".jsonl,.ndjson,application/x-ndjson", files: 1, title: { en: "JSONL to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 JSONL \u0625\u0644\u0649 CSV" }, description: { en: "Convert JSON Lines objects to CSV with columns in first-seen order. Nested values become JSON text, missing values stay blank, and formula-like cells are prefixed for spreadsheet safety. Local limits: 16 MiB input, 50,000 records, 512 fields and 64 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0643\u0627\u0626\u0646\u0627\u062A JSON Lines \u0625\u0644\u0649 CSV \u0645\u0639 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u062D\u0633\u0628 \u0623\u0648\u0644 \u0638\u0647\u0648\u0631. \u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u0625\u0644\u0649 \u0646\u0635 JSON\u060C \u0648\u062A\u0628\u0642\u0649 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u0641\u0642\u0648\u062F\u0629 \u0641\u0627\u0631\u063A\u0629\u060C \u0648\u062A\u064F\u0633\u0628\u0642 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0628\u0639\u0644\u0627\u0645\u0629 \u0644\u062A\u0642\u0644\u064A\u0644 \u0645\u062E\u0627\u0637\u0631 \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 16 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064850,000 \u0633\u062C\u0644 \u0648512 \u062D\u0642\u0644\u064B\u0627 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "json-to-csv", group: "spreadsheets", op: "jsonToCsv", form: "none", accept: ".json,application/json", files: 1, title: { en: "JSON array to CSV", ar: "\u062A\u062D\u0648\u064A\u0644 \u0645\u0635\u0641\u0648\u0641\u0629 JSON \u0625\u0644\u0649 CSV" }, description: { en: "Convert an array of JSON objects to a CSV table with a first-seen union of fields. Nested values become JSON text and formula-like cells are prefixed for spreadsheet safety. Local limits: 64 MiB input, 50,000 records, 512 fields and 64 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0645\u0635\u0641\u0648\u0641\u0629 \u0645\u0646 \u0643\u0627\u0626\u0646\u0627\u062A JSON \u0625\u0644\u0649 \u062C\u062F\u0648\u0644 CSV \u064A\u062C\u0645\u0639 \u0627\u0644\u062D\u0642\u0648\u0644 \u0628\u062A\u0631\u062A\u064A\u0628 \u0638\u0647\u0648\u0631\u0647\u0627. \u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u0625\u0644\u0649 \u0646\u0635 JSON \u0648\u062A\u064F\u0633\u0628\u0642 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0628\u0639\u0644\u0627\u0645\u0629 \u0644\u062A\u0642\u0644\u064A\u0644 \u0645\u062E\u0627\u0637\u0631 \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064850,000 \u0633\u062C\u0644 \u0648512 \u062D\u0642\u0644\u064B\u0627 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "csv-to-sql", group: "spreadsheets", op: "csvToSql", form: "sqlTableName", accept: ".csv,.tsv,text/csv,text/tab-separated-values", files: 1, title: { en: "CSV or TSV to SQL", ar: "\u062A\u062D\u0648\u064A\u0644 CSV \u0623\u0648 TSV \u0625\u0644\u0649 SQL" }, description: { en: "Generate a CREATE TABLE statement and INSERT statements from a delimited file. Headings are quoted and made unique, values are escaped text, and blank cells become NULL. Local limits: 64 MiB input, 100,000 records, 512 columns and 64 MiB output.", ar: "\u0623\u0646\u0634\u0626 \u0623\u0648\u0627\u0645\u0631 CREATE TABLE \u0648INSERT \u0645\u0646 \u0645\u0644\u0641 CSV \u0623\u0648 TSV. \u062A\u064F\u0642\u062A\u0628\u0633 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u062A\u064F\u062C\u0639\u0644 \u0641\u0631\u064A\u062F\u0629\u060C \u0648\u062A\u064F\u0647\u0631\u0628 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0635\u064A\u0629\u060C \u0648\u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0625\u0644\u0649 NULL. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648100,000 \u0633\u062C\u0644 \u0648512 \u0639\u0645\u0648\u062F\u064B\u0627 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "csv-transpose", group: "spreadsheets", op: "csvTranspose", form: "none", accept: ".csv,.tsv,text/csv,text/tab-separated-values", files: 1, title: { en: "Transpose CSV or TSV rows and columns", ar: "\u062A\u0628\u062F\u064A\u0644 \u0635\u0641\u0648\u0641 \u0648\u0623\u0639\u0645\u062F\u0629 CSV \u0623\u0648 TSV" }, description: { en: "Swap rows and columns in a delimited table and preserve CSV or TSV output. Formula-like cells are prefixed to reduce spreadsheet formula injection risk. Local limits: 64 MiB input, 512 rows or columns and 64 MiB output.", ar: "\u0628\u062F\u0651\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0648\u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0641\u064A \u062C\u062F\u0648\u0644 CSV \u0623\u0648 TSV \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C. \u062A\u064F\u0633\u0628\u0642 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0628\u0639\u0644\u0627\u0645\u0629 \u0644\u062A\u0642\u0644\u064A\u0644 \u0645\u062E\u0627\u0637\u0631 \u062D\u0642\u0646 \u0627\u0644\u0635\u064A\u063A \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648512 \u0635\u0641\u064B\u0627 \u0623\u0648 \u0639\u0645\u0648\u062F\u064B\u0627 \u064864 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "text-to-epub", group: "documents", op: "textToEpub", form: "epubSource", accept: "", files: 0, title: { en: "Create EPUB from text or Markdown", ar: "\u0625\u0646\u0634\u0627\u0621 EPUB \u0645\u0646 \u0646\u0635 \u0623\u0648 Markdown" }, description: { en: "Create a simple EPUB 3 book from pasted plain text or a small supported Markdown subset (headings, paragraphs and lists). Inline Markdown, links, code, tables, images and raw HTML are treated as plain text. Local limits: 5 MiB source, 4 KiB title, 256-byte language tag and 10 MiB generated EPUB.", ar: "\u0623\u0646\u0634\u0626 \u0643\u062A\u0627\u0628 EPUB 3 \u0628\u0633\u064A\u0637\u064B\u0627 \u0645\u0646 \u0646\u0635 \u0645\u0644\u0635\u0642 \u0623\u0648 \u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u062D\u062F\u0648\u062F\u0629 \u0645\u0646 Markdown (\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0648\u0627\u0644\u0642\u0648\u0627\u0626\u0645). \u062A\u064F\u0639\u0627\u0645\u0644 Markdown \u062F\u0627\u062E\u0644 \u0627\u0644\u0633\u0637\u0631 \u0648\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0634\u0641\u0631\u0629 \u0648\u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648HTML \u0627\u0644\u062E\u0627\u0645 \u0643\u0646\u0635 \u0639\u0627\u062F\u064A. \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062D\u0644\u064A\u0629: 5 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0645\u0635\u062F\u0631 \u06484 \u0643\u064A\u0644\u0648\u0628\u0627\u064A\u062A \u0644\u0644\u0639\u0646\u0648\u0627\u0646 \u0648256 \u0628\u0627\u064A\u062A \u0644\u0631\u0645\u0632 \u0627\u0644\u0644\u063A\u0629 \u064810 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641 EPUB \u0627\u0644\u0646\u0627\u062A\u062C." } },
    { id: "image-exif-viewer", group: "image-editing", op: "imageMetadataViewer", form: "none", accept: "image/jpeg,image/png,image/tiff,.jpg,.jpeg,.png,.tif,.tiff", files: 1, title: { en: "View image EXIF metadata", ar: "\u0639\u0631\u0636 \u0628\u064A\u0627\u0646\u0627\u062A EXIF \u0644\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Inspect common EXIF fields in JPEG, PNG eXIf, and TIFF files, including camera details, capture time and GPS coordinates when present. The report may reveal location or date information embedded in the image. Processing is local; input is limited to 64 MiB and the EXIF block to 2 MiB.", ar: "\u0627\u0641\u062D\u0635 \u062D\u0642\u0648\u0644 EXIF \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0641\u064A JPEG \u0648PNG \u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0629 \u0639\u0644\u0649 eXIf \u0648TIFF\u060C \u0645\u062B\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0648\u0648\u0642\u062A \u0627\u0644\u0627\u0644\u062A\u0642\u0627\u0637 \u0648\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A GPS \u0639\u0646\u062F \u0648\u062C\u0648\u062F\u0647\u0627. \u0642\u062F \u064A\u0643\u0634\u0641 \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639 \u0623\u0648 \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0648\u0643\u062A\u0644\u0629 EXIF \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A\u0627\u0646." } },
    { id: "placeholder-image-generator", group: "image-editing", op: "imagePlaceholder", form: "imagePlaceholder", accept: "", files: 0, title: { en: "Generate a placeholder image", ar: "\u0625\u0646\u0634\u0627\u0621 \u0635\u0648\u0631\u0629 \u0645\u0624\u0642\u062A\u0629" }, description: { en: "Create a labeled placeholder image at custom dimensions and colors, then download it as PNG, JPG or WebP. No source file is needed. Limits: 4,096 px per side and 16 megapixels; encoding support depends on the browser.", ar: "\u0623\u0646\u0634\u0626 \u0635\u0648\u0631\u0629 \u0645\u0624\u0642\u062A\u0629 \u0628\u062A\u0639\u0644\u064A\u0642 \u0648\u0623\u0628\u0639\u0627\u062F \u0648\u0623\u0644\u0648\u0627\u0646 \u062A\u062E\u062A\u0627\u0631\u0647\u0627\u060C \u062B\u0645 \u0646\u0632\u0651\u0644\u0647\u0627 \u0628\u0635\u064A\u063A\u0629 PNG \u0623\u0648 JPG \u0623\u0648 WebP. \u0644\u0627 \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0644\u0641 \u0645\u0635\u062F\u0631. \u0627\u0644\u062D\u062F\u0648\u062F: 4,096 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u064816 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644\u061B \u0648\u064A\u0639\u062A\u0645\u062F \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0639\u0644\u0649 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "video-custom-resizer", group: "video-editing", op: "videoResizeCustom", form: "videoResizeCustom", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Resize video to custom dimensions", ar: "\u062A\u063A\u064A\u064A\u0631 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0625\u0644\u0649 \u0645\u0642\u0627\u0633 \u0645\u062E\u0635\u0635" }, description: { en: "Re-encode a local video to a custom width and height, either preserving the whole frame with black bars or stretching to fill. WebM export is limited to 180 seconds and 16 megapixels per frame; audio is retained when browser capture is available.", ar: "\u0623\u0639\u062F \u062A\u0631\u0645\u064A\u0632 \u0641\u064A\u062F\u064A\u0648 \u0645\u062D\u0644\u064A \u0628\u0639\u0631\u0636 \u0648\u0627\u0631\u062A\u0641\u0627\u0639 \u062A\u062E\u062A\u0627\u0631\u0647\u0645\u0627\u060C \u0645\u0639 \u0627\u062D\u062A\u0648\u0627\u0621 \u0627\u0644\u0625\u0637\u0627\u0631 \u0643\u0627\u0645\u0644\u064B\u0627 \u0648\u0625\u0636\u0627\u0641\u0629 \u0623\u0634\u0631\u0637\u0629 \u0633\u0648\u062F\u0627\u0621 \u0623\u0648 \u062A\u0645\u062F\u064A\u062F\u0647 \u0644\u0645\u0644\u0621 \u0627\u0644\u0645\u0642\u0627\u0633. \u064A\u0642\u062A\u0635\u0631 \u0625\u062E\u0631\u0627\u062C WebM \u0639\u0644\u0649 180 \u062B\u0627\u0646\u064A\u0629 \u064816 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0625\u0637\u0627\u0631\u061B \u0648\u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u062A \u0625\u0630\u0627 \u0623\u062A\u0627\u062D \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u062A\u0642\u0627\u0637\u0647." } },
    { id: "video-rotate-flip-custom", group: "video-editing", op: "videoTransform", form: "videoTransform", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Rotate and flip video", ar: "\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0642\u0644\u0628\u0647" }, description: { en: "Rotate a local video by any whole angle from 0\u2013359 degrees and optionally flip it horizontally, vertically or both. The full rotated frame is kept where supported; export is WebM, up to 180 seconds and 16 megapixels per frame, with audio retained when available.", ar: "\u062F\u0648\u0651\u0631 \u0641\u064A\u062F\u064A\u0648 \u0645\u062D\u0644\u064A\u064B\u0627 \u0628\u0623\u064A \u0632\u0627\u0648\u064A\u0629 \u0635\u062D\u064A\u062D\u0629 \u0645\u0646 0 \u0625\u0644\u0649 359 \u062F\u0631\u062C\u0629\u060C \u0648\u0627\u0642\u0644\u0628\u0647 \u0623\u0641\u0642\u064A\u064B\u0627 \u0623\u0648 \u0631\u0623\u0633\u064A\u064B\u0627 \u0623\u0648 \u0641\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647\u064A\u0646 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u064B\u0627. \u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u0645\u064F\u062F\u0627\u0631 \u0643\u0627\u0645\u0644\u064B\u0627 \u0636\u0645\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629\u061B \u0648\u0627\u0644\u0625\u062E\u0631\u0627\u062C WebM \u062D\u062A\u0649 180 \u062B\u0627\u0646\u064A\u0629 \u064816 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0625\u0637\u0627\u0631\u060C \u0645\u0639 \u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u062A \u0639\u0646\u062F \u062A\u0648\u0641\u0631\u0647." } },
    { id: "video-volume-adjuster", group: "video-editing", op: "videoVolume", form: "videoVolume", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Adjust video audio volume", ar: "\u0636\u0628\u0637 \u0645\u0633\u062A\u0648\u0649 \u0635\u0648\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648" }, description: { en: "Raise, lower, or mute a video's audio from 0\u2013200% and export a local WebM copy. The video is re-encoded at up to 1920 \xD7 1080 and 180 seconds; audio capture must be supported by the browser. Levels above 100% may clip or distort.", ar: "\u0627\u0631\u0641\u0639 \u0635\u0648\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0623\u0648 \u0627\u062E\u0641\u0636\u0647 \u0623\u0648 \u0627\u0643\u062A\u0645\u0647 \u0645\u0646 0 \u0625\u0644\u0649 200%\u060C \u062B\u0645 \u0635\u062F\u0651\u0631 \u0646\u0633\u062E\u0629 WebM \u0645\u062D\u0644\u064A\u0629. \u064A\u064F\u0639\u0627\u062F \u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062D\u062A\u0649 1920 \xD7 1080 \u0648\u0644\u0645\u062F\u0629 180 \u062B\u0627\u0646\u064A\u0629\u061B \u0648\u064A\u0634\u062A\u0631\u0637 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627\u0644\u062A\u0642\u0627\u0637 \u0627\u0644\u0635\u0648\u062A. \u0642\u062F \u062A\u0624\u062F\u064A \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0623\u0639\u0644\u0649 \u0645\u0646 100% \u0625\u0644\u0649 \u0627\u0644\u062A\u0634\u0648\u064A\u0634 \u0623\u0648 \u0627\u0644\u0642\u0635." } },
    { id: "file-inspector", group: "developer-tools", op: "fileInspector", form: "none", accept: "", files: 1, title: { en: "Inspect file type and signature", ar: "\u0641\u062D\u0635 \u0646\u0648\u0639 \u0627\u0644\u0645\u0644\u0641 \u0648\u062A\u0648\u0642\u064A\u0639\u0647" }, description: { en: "Review extension, browser MIME hint, common file signature, and bounded first/last byte previews in a downloadable JSON report. Only up to 32 bytes from each end are read; this is not a malware or integrity scan. Processing stays local.", ar: "\u0627\u0641\u062D\u0635 \u0627\u0645\u062A\u062F\u0627\u062F \u0627\u0644\u0645\u0644\u0641 \u0648\u062A\u0644\u0645\u064A\u062D MIME \u0645\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0648\u0628\u0635\u0645\u0627\u062A \u0635\u064A\u063A \u0634\u0627\u0626\u0639\u0629 \u0648\u0645\u0639\u0627\u064A\u0646\u0629 \u0645\u062D\u062F\u0648\u062F\u0629 \u0644\u0623\u0648\u0644 \u0648\u0622\u062E\u0631 \u0628\u0627\u064A\u062A\u0627\u062A \u0641\u064A \u062A\u0642\u0631\u064A\u0631 JSON. \u062A\u064F\u0642\u0631\u0623 \u062D\u062A\u0649 32 \u0628\u0627\u064A\u062A\u064B\u0627 \u0645\u0646 \u0643\u0644 \u0637\u0631\u0641 \u0641\u0642\u0637\u061B \u0647\u0630\u0627 \u0644\u064A\u0633 \u0641\u062D\u0635\u064B\u0627 \u0644\u0644\u0628\u0631\u0645\u062C\u064A\u0627\u062A \u0627\u0644\u062E\u0628\u064A\u062B\u0629 \u0623\u0648 \u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0644\u0641. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629." } },
    { id: "image-color-histogram", group: "image-editing", op: "imageColorHistogram", form: "none", accept: "image/*", files: 1, title: { en: "Analyze an image color histogram", ar: "\u062A\u062D\u0644\u064A\u0644 \u0645\u062F\u0631\u062C \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Count 256 intensity bins for red, green, blue, and approximate Rec. 709 luminance; export channel summaries as JSON and CSV. Fully transparent pixels are excluded and partial transparency is composited over white. Local limits: 64 MiB, 20,000 pixels per side, and 20 megapixels.", ar: "\u0627\u062D\u0633\u0628 256 \u062F\u0631\u062C\u0629 \u0634\u062F\u0629 \u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0623\u062D\u0645\u0631 \u0648\u0627\u0644\u0623\u062E\u0636\u0631 \u0648\u0627\u0644\u0623\u0632\u0631\u0642 \u0648\u0627\u0644\u0633\u0637\u0648\u0639 \u0627\u0644\u062A\u0642\u0631\u064A\u0628\u064A \u0648\u0641\u0642 Rec. 709\u061B \u0648\u0635\u062F\u0651\u0631 \u0645\u0644\u062E\u0635 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0628\u0635\u064A\u063A\u062A\u064A JSON \u0648CSV. \u062A\u064F\u0633\u062A\u0628\u0639\u062F \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u062A\u0645\u0627\u0645\u064B\u0627 \u0648\u062A\u064F\u062F\u0645\u062C \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u062C\u0632\u0626\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0628\u064A\u0636. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u064820 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644." } },
    { id: "audio-fade", group: "audio-editing", op: "audioFade", form: "audioFade", accept: "audio/*,.mp3,.wav,.m4a,.ogg,.flac", files: 1, title: { en: "Fade audio in and out", ar: "\u062A\u0644\u0627\u0634\u064A \u0627\u0644\u0635\u0648\u062A \u062A\u062F\u0631\u064A\u062C\u064A\u064B\u0627 \u0639\u0646\u062F \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u0627\u0644\u0646\u0647\u0627\u064A\u0629" }, description: { en: "Set separate linear fade-in and fade-out durations for decoded mono or stereo audio and export a 16-bit PCM WAV. Durations are checked against the clip length; supported input formats depend on the browser. Processing stays local.", ar: "\u062D\u062F\u0651\u062F \u0645\u062F\u062A\u064A \u0627\u0644\u062A\u0644\u0627\u0634\u064A \u0627\u0644\u062E\u0637\u064A \u0644\u0644\u0635\u0648\u062A \u0639\u0646\u062F \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u0627\u0644\u0646\u0647\u0627\u064A\u0629 \u0643\u0644\u0651\u064C \u0639\u0644\u0649 \u062D\u062F\u0629 \u0644\u0645\u0644\u0641 \u0635\u0648\u062A\u064A \u0623\u062D\u0627\u062F\u064A \u0623\u0648 \u0633\u062A\u064A\u0631\u064A\u0648 \u0645\u0641\u0643\u0648\u0643\u060C \u062B\u0645 \u0635\u062F\u0651\u0631\u0647 \u0643\u0640WAV \u0628\u0639\u0645\u0642 16-\u0628\u062A PCM. \u062A\u064F\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062F\u062F \u0645\u0642\u0627\u0628\u0644 \u0637\u0648\u0644 \u0627\u0644\u0645\u0642\u0637\u0639\u061B \u0648\u062A\u0639\u062A\u0645\u062F \u0635\u064A\u063A \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629." } },
    { id: "docx-tables-to-csv", group: "documents", op: "docxTablesToCsv", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Export Word tables to CSV files", ar: "\u062A\u0635\u062F\u064A\u0631 \u062C\u062F\u0627\u0648\u0644 Word \u0625\u0644\u0649 \u0645\u0644\u0641\u0627\u062A CSV" }, description: { en: "Extract top-level Word tables into one UTF-8 CSV per table inside a ZIP archive, with an index file. Formula-like cells are prefixed to reduce spreadsheet formula injection risk. Nested tables, merged-cell layout, formatting and images are not preserved. Processed locally; limited to 64 MiB input, 500,000 cells and 128 MiB output.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u062C\u062F\u0627\u0648\u0644 Word \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0625\u0644\u0649 \u0645\u0644\u0641 CSV \u0628\u062A\u0631\u0645\u064A\u0632 UTF-8 \u0644\u0643\u0644 \u062C\u062F\u0648\u0644 \u062F\u0627\u062E\u0644 ZIP \u0645\u0639 \u0645\u0644\u0641 \u0641\u0647\u0631\u0633. \u062A\u064F\u0633\u0628\u0642 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0644\u062A\u0642\u0644\u064A\u0644 \u062E\u0637\u0631 \u062D\u0642\u0646 \u0627\u0644\u0635\u064A\u063A \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u0623\u0648 \u062A\u062E\u0637\u064A\u0637\u0627\u062A \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0645\u062F\u0645\u062C\u0629 \u0623\u0648 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0623\u0648 \u0627\u0644\u0635\u0648\u0631. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0628\u062D\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648500,000 \u062E\u0644\u064A\u0629 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "docx-tables-to-json", group: "documents", op: "docxTablesToJson", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Export Word tables to JSON", ar: "\u062A\u0635\u062F\u064A\u0631 \u062C\u062F\u0627\u0648\u0644 Word \u0625\u0644\u0649 JSON" }, description: { en: "Extract top-level Word tables into JSON arrays of rows and plain-text cells. Nested tables, merged-cell layout, formatting and images are not preserved. Processed locally; limited to 64 MiB input, 500,000 cells and 16 MiB output.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u062C\u062F\u0627\u0648\u0644 Word \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0625\u0644\u0649 \u0645\u0635\u0641\u0648\u0641\u0627\u062A JSON \u0645\u0646 \u0627\u0644\u0635\u0641\u0648\u0641 \u0648\u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0646\u0635\u064A\u0629. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u0623\u0648 \u062A\u062E\u0637\u064A\u0637\u0627\u062A \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0645\u062F\u0645\u062C\u0629 \u0623\u0648 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0623\u0648 \u0627\u0644\u0635\u0648\u0631. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629\u061B \u0628\u062D\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648500,000 \u062E\u0644\u064A\u0629 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "image-trim-transparent-borders", group: "image-editing", op: "imageTrimTransparent", form: "imageTrimTransparent", accept: "image/*", files: 1, title: { en: "Trim transparent image borders", ar: "\u0642\u0635 \u0627\u0644\u062D\u0648\u0627\u0641 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Crop a PNG output to the smallest rectangle containing pixels above a chosen alpha threshold. Alpha is preserved. Animation and metadata are not preserved. Local limits: 64 MiB input, 20,000 px per side, 10 megapixels and 128 MiB output.", ar: "\u0627\u0642\u0635\u0635 \u0646\u0627\u062A\u062C PNG \u0625\u0644\u0649 \u0623\u0635\u063A\u0631 \u0645\u0633\u062A\u0637\u064A\u0644 \u064A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0628\u0643\u0633\u0644\u0627\u062A \u062A\u062A\u062C\u0627\u0648\u0632 \u062D\u062F \u0634\u0641\u0627\u0641\u064A\u0629 \u062A\u062E\u062A\u0627\u0631\u0647. \u062A\u064F\u062D\u0641\u0638 \u0642\u0646\u0627\u0629 \u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629\u060C \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "image-alpha-mask", group: "image-editing", op: "imageAlphaMask", form: "none", accept: "image/*", files: 1, title: { en: "Create a mask from image transparency", ar: "\u0625\u0646\u0634\u0627\u0621 \u0642\u0646\u0627\u0639 \u0645\u0646 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Turn each source alpha value into an opaque grayscale PNG: transparent pixels become black and opaque pixels become white. Animation and metadata are not preserved. Local limits: 64 MiB input, 20,000 px per side, 10 megapixels and 128 MiB output.", ar: "\u062D\u0648\u0651\u0644 \u0642\u064A\u0645\u0629 \u0634\u0641\u0627\u0641\u064A\u0629 \u0643\u0644 \u0628\u0643\u0633\u0644 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629 PNG \u0631\u0645\u0627\u062F\u064A\u0629 \u0645\u0639\u062A\u0645\u0629: \u0627\u0644\u0634\u0641\u0627\u0641 \u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0645\u0639\u062A\u0645 \u0623\u0628\u064A\u0636. \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "image-color-replace", group: "image-editing", op: "imageColorReplace", form: "imageColorReplace", accept: "image/*", files: 1, title: { en: "Replace a color in an image", ar: "\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0644\u0648\u0646 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629" }, description: { en: "Replace pixels near a target RGB color using an adjustable Euclidean tolerance, preserving each pixel\u2019s alpha. Output is PNG; animation and metadata are not preserved. Local limits: 64 MiB input, 20,000 px per side, 10 megapixels and 128 MiB output.", ar: "\u0627\u0633\u062A\u0628\u062F\u0644 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0644\u0648\u0646 RGB \u062A\u062E\u062A\u0627\u0631\u0647 \u0628\u0647\u0627\u0645\u0634 \u0645\u0633\u0627\u0641\u0629 \u0642\u0627\u0628\u0644 \u0644\u0644\u0636\u0628\u0637\u060C \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0634\u0641\u0627\u0641\u064A\u0629 \u0643\u0644 \u0628\u0643\u0633\u0644. \u0627\u0644\u0625\u062E\u0631\u0627\u062C PNG\u061B \u0648\u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u062D\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629. \u0627\u0644\u062D\u062F\u0648\u062F \u0645\u062D\u0644\u064A\u064B\u0627: 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064820,000 \u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u062C\u0627\u0646\u0628 \u064810 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0648128 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062E\u0631\u0627\u062C." } },
    { id: "audio-to-mono", group: "audio-editing", op: "audioToMono", form: "none", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm,.flac", files: 1, title: { en: "Convert audio to mono", ar: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0625\u0644\u0649 \u0623\u062D\u0627\u062F\u064A" }, description: { en: "Average decoded stereo channels sample by sample and export a mono 16-bit PCM WAV. Opposite-phase audio may partially cancel. Supports browser-decodable mono or stereo files up to 100 MiB and 60 minutes; processing stays local.", ar: "\u0627\u0645\u0632\u062C \u0642\u0646\u0627\u062A\u064A \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0645\u062C\u0633\u0645 \u0628\u0623\u062E\u0630 \u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0639\u064A\u0646\u0627\u062A \u062B\u0645 \u0635\u062F\u0651\u0631 WAV \u0623\u062D\u0627\u062F\u064A\u064B\u0627 \u0628\u0639\u0645\u0642 16-\u0628\u062A PCM. \u0642\u062F \u062A\u062A\u0644\u0627\u0634\u0649 \u062C\u0632\u0626\u064A\u064B\u0627 \u0627\u0644\u0623\u0635\u0648\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0637\u0648\u0631 \u0627\u0644\u0645\u062A\u0639\u0627\u0643\u0633. \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u0629 \u0623\u0648 \u0627\u0644\u0645\u062C\u0633\u0645\u0629 \u0627\u0644\u062A\u064A \u064A\u0641\u0643\u0647\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062D\u062A\u0649 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629\u061B \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629." } },
    { id: "audio-split-stereo", group: "audio-editing", op: "audioSplitStereo", form: "none", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm,.flac", files: 1, title: { en: "Split stereo audio into left and right", ar: "\u0641\u0635\u0644 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0645\u062C\u0633\u0645 \u0625\u0644\u0649 \u0642\u0646\u0627\u062A\u064A \u0627\u0644\u064A\u0633\u0627\u0631 \u0648\u0627\u0644\u064A\u0645\u064A\u0646" }, description: { en: "Export the left and right channels of a decoded stereo recording as separate mono 16-bit PCM WAV files. Requires exactly two channels. Supports files up to 100 MiB and 60 minutes; processing stays local.", ar: "\u0635\u062F\u0651\u0631 \u0642\u0646\u0627\u062A\u064A \u0627\u0644\u064A\u0633\u0627\u0631 \u0648\u0627\u0644\u064A\u0645\u064A\u0646 \u0645\u0646 \u062A\u0633\u062C\u064A\u0644 \u0645\u062C\u0633\u0645 \u0645\u0641\u0643\u0648\u0643 \u0643\u0645\u0644\u0641\u064A WAV \u0623\u062D\u0627\u062F\u064A\u064A\u0646 \u0628\u0639\u0645\u0642 16-\u0628\u062A PCM. \u064A\u062A\u0637\u0644\u0628 \u0627\u0644\u0645\u0644\u0641 \u0642\u0646\u0627\u062A\u064A\u0646 \u0628\u0627\u0644\u0636\u0628\u0637. \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062D\u062A\u0649 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629\u061B \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629." } },
    { id: "audio-silence-finder", group: "audio-editing", op: "audioSilenceReport", form: "audioSilenceReport", accept: "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm,.flac", files: 1, title: { en: "Find quiet sections in audio", ar: "\u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0647\u0627\u062F\u0626\u0629 \u0641\u064A \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Scan mono or stereo audio in 100 ms RMS windows and export approximate low-level regions as JSON and CSV. Choose a dBFS threshold and minimum duration. Boundaries are approximate and this is a review aid, not automatic editing. Supports files up to 100 MiB and 60 minutes; processing stays local.", ar: "\u0627\u0641\u062D\u0635 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0623\u062D\u0627\u062F\u064A \u0623\u0648 \u0627\u0644\u0645\u062C\u0633\u0645 \u0628\u0646\u0648\u0627\u0641\u0630 RMS \u0645\u062F\u062A\u0647\u0627 100 \u0645\u0644\u0644\u064A \u062B\u0627\u0646\u064A\u0629 \u0648\u0635\u062F\u0651\u0631 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0645\u0646\u062E\u0641\u0636\u0629 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u062A\u0642\u0631\u064A\u0628\u064A\u064B\u0627 \u0628\u0635\u064A\u063A\u062A\u064A JSON \u0648CSV. \u0627\u062E\u062A\u0631 \u062D\u062F dBFS \u0648\u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u062F\u0646\u064A\u0627. \u0627\u0644\u062A\u0648\u0642\u064A\u062A \u062A\u0642\u0631\u064A\u0628\u064A \u0648\u0627\u0644\u0623\u062F\u0627\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0644\u0627 \u0644\u0644\u062A\u062D\u0631\u064A\u0631 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A. \u062A\u062F\u0639\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062D\u062A\u0649 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629\u061B \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629." } },
    { id: "video-pan-zoom", group: "video-editing", op: "videoPanZoom", form: "videoPanZoom", accept: "video/*,.mp4,.webm,.mov,.m4v", files: 1, title: { en: "Pan and zoom a video between keyframes", ar: "\u062A\u062D\u0631\u064A\u0643 \u0625\u0637\u0627\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u062A\u0643\u0628\u064A\u0631\u0647 \u0628\u064A\u0646 \u0646\u0642\u0637\u062A\u064A \u0628\u062F\u0627\u064A\u0629 \u0648\u0646\u0647\u0627\u064A\u0629" }, description: { en: "Interpolate the crop position and zoom from a starting frame to an ending frame, then export a local WebM. Zoom ranges from 100\u2013400%; pan follows the available crop travel from left/top to right/bottom. Audio is retained when browser capture supports it. Limits: 512 MiB, 180 seconds and 16 megapixels per source frame.", ar: "\u062D\u0631\u0651\u0643 \u0645\u0648\u0636\u0639 \u0627\u0644\u0642\u0635 \u0648\u0627\u0644\u062A\u0643\u0628\u064A\u0631 \u062A\u062F\u0631\u064A\u062C\u064A\u064B\u0627 \u0645\u0646 \u0625\u0637\u0627\u0631 \u0628\u062F\u0627\u064A\u0629 \u0625\u0644\u0649 \u0625\u0637\u0627\u0631 \u0646\u0647\u0627\u064A\u0629 \u062B\u0645 \u0635\u062F\u0651\u0631 WebM \u0645\u062D\u0644\u064A\u064B\u0627. \u064A\u062A\u0631\u0627\u0648\u062D \u0627\u0644\u062A\u0643\u0628\u064A\u0631 \u0628\u064A\u0646 100 \u0648400%\u061B \u0648\u064A\u062A\u062D\u0631\u0643 \u0627\u0644\u0642\u0635 \u0636\u0645\u0646 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0645\u0646 \u0627\u0644\u064A\u0633\u0627\u0631/\u0627\u0644\u0623\u0639\u0644\u0649 \u0625\u0644\u0649 \u0627\u0644\u064A\u0645\u064A\u0646/\u0627\u0644\u0623\u0633\u0641\u0644. \u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u062A \u0625\u0630\u0627 \u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u062A\u0642\u0627\u0637\u0647. \u0627\u0644\u062D\u062F\u0648\u062F: 512 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0648180 \u062B\u0627\u0646\u064A\u0629 \u064816 \u0645\u064A\u063A\u0627\u0628\u0643\u0633\u0644 \u0644\u0643\u0644 \u0625\u0637\u0627\u0631 \u0645\u0635\u062F\u0631." } },
    { id: "docx-heading-outline", group: "documents", op: "docxHeadingOutline", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Extract a Word heading outline", ar: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0645\u062E\u0637\u0637 \u0639\u0646\u0627\u0648\u064A\u0646 Word" }, description: { en: "Export DOCX headings and outline levels as ordered JSON with paragraph numbers. Requires Word heading styles or explicit outline metadata; visual formatting alone is not inferred. Processes locally with a 64 MiB input and 16 MiB XML/report limit.", ar: "\u0635\u062F\u0651\u0631 \u0639\u0646\u0627\u0648\u064A\u0646 DOCX \u0648\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0637\u0637 \u0625\u0644\u0649 JSON \u0645\u0631\u062A\u0628 \u0645\u0639 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0641\u0642\u0631\u0627\u062A. \u064A\u062A\u0637\u0644\u0628 \u0623\u0646\u0645\u0627\u0637 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u064A Word \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062E\u0637\u0637 \u0635\u0631\u064A\u062D\u0629\u061B \u0648\u0644\u0627 \u064A\u0633\u062A\u0646\u062A\u062C \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0645\u0646 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0645\u0631\u0626\u064A \u0648\u062D\u062F\u0647. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u062D\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641\u0627\u062A XML \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0631." } },
    { id: "docx-hyperlink-report", group: "documents", op: "docxHyperlinkReport", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Report hyperlinks in a Word document", ar: "\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0641\u064A \u0645\u0633\u062A\u0646\u062F Word" }, description: { en: "List DOCX hyperlink text, relationship targets and internal anchors in JSON. Targets are reported only and are never opened; links outside the main document part may be omitted. Processes locally with a 64 MiB input and 16 MiB XML/report limit.", ar: "\u0627\u0639\u0631\u0636 \u0646\u0635 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u0639\u0644\u0627\u0642\u0627\u062A \u0648\u0627\u0644\u0645\u0631\u0627\u0633\u064A \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629 \u0641\u064A DOCX \u0628\u0635\u064A\u063A\u0629 JSON. \u062A\u064F\u0639\u0631\u0636 \u0627\u0644\u0623\u0647\u062F\u0627\u0641 \u0643\u0646\u0635 \u0641\u0642\u0637 \u0648\u0644\u0627 \u062A\u064F\u0641\u062A\u062D\u061B \u0648\u0642\u062F \u0644\u0627 \u062A\u0638\u0647\u0631 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u062E\u0627\u0631\u062C \u062C\u0632\u0621 \u0627\u0644\u0645\u0633\u062A\u0646\u062F \u0627\u0644\u0631\u0626\u064A\u0633\u064A. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u062D\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641\u0627\u062A XML \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0631." } },
    { id: "docx-notes-to-json", group: "documents", op: "docxNotesExport", form: "none", accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", files: 1, title: { en: "Export Word footnotes and endnotes", ar: "\u062A\u0635\u062F\u064A\u0631 \u0627\u0644\u062D\u0648\u0627\u0634\u064A \u0627\u0644\u0633\u0641\u0644\u064A\u0629 \u0648\u0627\u0644\u062E\u062A\u0627\u0645\u064A\u0629 \u0645\u0646 Word" }, description: { en: "Extract standard DOCX footnote and endnote text into separate JSON arrays. Formatting, numbering, layout and references are not reconstructed; empty notes and separator entries are skipped. Processes locally with a 64 MiB input and 16 MiB XML/report limit.", ar: "\u0627\u0633\u062A\u062E\u0631\u062C \u0646\u0635 \u0627\u0644\u062D\u0648\u0627\u0634\u064A \u0627\u0644\u0633\u0641\u0644\u064A\u0629 \u0648\u0627\u0644\u062E\u062A\u0627\u0645\u064A\u0629 \u0627\u0644\u0642\u064A\u0627\u0633\u064A\u0629 \u0645\u0646 DOCX \u0625\u0644\u0649 \u0645\u0635\u0641\u0648\u0641\u062A\u064E\u064A JSON \u0645\u0646\u0641\u0635\u0644\u062A\u064A\u0646. \u0644\u0627 \u064A\u064F\u0639\u0627\u062F \u0628\u0646\u0627\u0621 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0623\u0648 \u0627\u0644\u062A\u0631\u0642\u064A\u0645 \u0623\u0648 \u0627\u0644\u062A\u062E\u0637\u064A\u0637 \u0623\u0648 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u061B \u0648\u062A\u064F\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u0648\u0627\u0634\u064A \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0648\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0641\u0635\u0644. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u062D\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641\u0627\u062A XML \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0631." } },
    { id: "pptx-to-json", group: "documents", op: "pptxToJson", form: "none", accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation", files: 1, title: { en: "Export PowerPoint slide text as JSON", ar: "\u062A\u0635\u062F\u064A\u0631 \u0646\u0635 \u0634\u0631\u0627\u0626\u062D PowerPoint \u0625\u0644\u0649 JSON" }, description: { en: "Export numbered slides and their non-empty text paragraphs as structured JSON. Speaker notes, chart labels, images and layout are excluded. Processes locally with limits of 64 MiB input, 1,000 slides and 16 MiB XML/report.", ar: "\u0635\u062F\u0651\u0631 \u0627\u0644\u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0645\u0631\u0642\u0645\u0629 \u0648\u0641\u0642\u0631\u0627\u062A\u0647\u0627 \u0627\u0644\u0646\u0635\u064A\u0629 \u063A\u064A\u0631 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0625\u0644\u0649 JSON \u0645\u0646\u0638\u0645. \u0644\u0627 \u064A\u0634\u0645\u0644 \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u062B \u0623\u0648 \u062A\u0633\u0645\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0623\u0648 \u0627\u0644\u0635\u0648\u0631 \u0623\u0648 \u0627\u0644\u062A\u062E\u0637\u064A\u0637. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u062D\u062F\u0648\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u06481000 \u0634\u0631\u064A\u062D\u0629 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641\u0627\u062A XML \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0631." } },
    { id: "pptx-slide-inventory", group: "documents", op: "pptxSlideInventory", form: "none", accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation", files: 1, title: { en: "Inventory PowerPoint slide content", ar: "\u062C\u0631\u062F \u0645\u062D\u062A\u0648\u0649 \u0634\u0631\u0627\u0626\u062D PowerPoint" }, description: { en: "Report per-slide text volume and counts of shapes, pictures, connectors, groups, graphic frames and tables. Counts reflect package markup, not rendered appearance. Processes locally with limits of 64 MiB input, 1,000 slides and 16 MiB XML/report.", ar: "\u0627\u0639\u0631\u0636 \u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0648\u0623\u0639\u062F\u0627\u062F \u0627\u0644\u0623\u0634\u0643\u0627\u0644 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0645\u0648\u0635\u0644\u0627\u062A \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0648\u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0633\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0644\u0643\u0644 \u0634\u0631\u064A\u062D\u0629. \u062A\u0639\u0643\u0633 \u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0628\u0646\u064A\u0629 \u0627\u0644\u062D\u0632\u0645\u0629 \u0644\u0627 \u0627\u0644\u0645\u0638\u0647\u0631 \u0627\u0644\u0645\u0639\u0631\u0648\u0636. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u062D\u062F\u0648\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u06481000 \u0634\u0631\u064A\u062D\u0629 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641\u0627\u062A XML \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0631." } },
    { id: "pptx-hyperlink-report", group: "documents", op: "pptxHyperlinkReport", form: "none", accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation", files: 1, title: { en: "Report hyperlinks in PowerPoint", ar: "\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0641\u064A PowerPoint" }, description: { en: "List text associated with PowerPoint click and hover hyperlink markup, relationship targets and actions as JSON. Targets are never opened; non-paragraph links or other link formats may be omitted. Processes locally with limits of 64 MiB input, 1,000 slides and 16 MiB XML/report.", ar: "\u0627\u0639\u0631\u0636 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0631\u062A\u0628\u0637 \u0628\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0639\u0646\u062F \u0627\u0644\u0646\u0642\u0631 \u0623\u0648 \u0627\u0644\u0645\u0631\u0648\u0631 \u0641\u064A PowerPoint \u0648\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u0639\u0644\u0627\u0642\u0627\u062A \u0648\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0628\u0635\u064A\u063A\u0629 JSON. \u0644\u0627 \u062A\u064F\u0641\u062A\u062D \u0627\u0644\u0623\u0647\u062F\u0627\u0641\u061B \u0648\u0642\u062F \u0644\u0627 \u062A\u0638\u0647\u0631 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u062E\u0627\u0631\u062C \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0623\u0648 \u0627\u0644\u0645\u0635\u0627\u063A\u0629 \u0628\u0637\u0631\u0642 \u0623\u062E\u0631\u0649. \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 \u0628\u062D\u062F\u0648\u062F 64 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u06481000 \u0634\u0631\u064A\u062D\u0629 \u064816 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0645\u0644\u0641\u0627\u062A XML \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0631." } },
    { id: "byte-size-converter", group: "useful-tools", op: "bytesConverter", form: "byteSize", accept: "", files: 0, title: { en: "Byte size converter", ar: "\u0645\u062D\u0648\u0644 \u0623\u062D\u062C\u0627\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A" }, description: { en: "Convert byte quantities between decimal KB/MB/GB/TB and binary KiB/MiB/GiB/TiB units. Shows the exact byte count when it is safely representable.", ar: "\u062D\u0648\u0651\u0644 \u0623\u062D\u062C\u0627\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0628\u064A\u0646 \u0648\u062D\u062F\u0627\u062A KB/MB/GB/TB \u0627\u0644\u0639\u0634\u0631\u064A\u0629 \u0648\u0648\u062D\u062F\u0627\u062A KiB/MiB/GiB/TiB \u0627\u0644\u062B\u0646\u0627\u0626\u064A\u0629. \u064A\u0639\u0631\u0636 \u0639\u062F\u062F \u0627\u0644\u0628\u0627\u064A\u062A\u0627\u062A \u0639\u0646\u062F \u0625\u0645\u0643\u0627\u0646 \u062A\u0645\u062B\u064A\u0644\u0647 \u0628\u062F\u0642\u0629." } },
    { id: "text-diff", group: "useful-tools", op: "textDiff", form: "textDiff", accept: "", files: 0, title: { en: "Text diff tool", ar: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0627\u0644\u0646\u0635\u0648\u0635" }, description: { en: "Compare two pasted texts line by line and download a unified-style diff. Inputs are limited to 100,000 characters each and 1.5 million line-pair comparisons.", ar: "\u0642\u0627\u0631\u0646 \u0646\u0635\u064A\u0646 \u0645\u0644\u0635\u0642\u064A\u0646 \u0633\u0637\u0631\u064B\u0627 \u0628\u0633\u0637\u0631 \u0648\u0646\u0632\u0651\u0644 \u0646\u062A\u064A\u062C\u0629 \u0628\u0623\u0633\u0644\u0648\u0628 diff \u0645\u0648\u062D\u062F. \u0627\u0644\u062D\u062F 100,000 \u062D\u0631\u0641 \u0644\u0643\u0644 \u0646\u0635 \u06481.5 \u0645\u0644\u064A\u0648\u0646 \u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u064A\u0646 \u0627\u0644\u0623\u0633\u0637\u0631." } },
    { id: "ipv4-subnet-calculator", group: "useful-tools", op: "subnetCalculator", form: "ipv4Subnet", accept: "", files: 0, title: { en: "IPv4 subnet calculator", ar: "\u062D\u0627\u0633\u0628\u0629 \u0634\u0628\u0643\u0627\u062A IPv4" }, description: { en: "Calculate network, broadcast, mask, wildcard, address count and usable host range from an IPv4 CIDR prefix. Includes /31 and /32 edge cases.", ar: "\u0627\u062D\u0633\u0628 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0634\u0628\u0643\u0629 \u0648\u0627\u0644\u0628\u062B \u0648\u0627\u0644\u0642\u0646\u0627\u0639 \u0648\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u0636\u064A\u0641\u064A\u0646 \u0645\u0646 \u0628\u0627\u062F\u0626\u0629 IPv4/CIDR\u060C \u0645\u0639 \u062F\u0639\u0645 \u062D\u0627\u0644\u0627\u062A /31 \u0648/32." } },
    { id: "css-clamp-generator", group: "useful-tools", op: "cssClamp", form: "cssClamp", accept: "", files: 0, title: { en: "CSS clamp generator", ar: "\u0645\u0648\u0644\u062F CSS clamp" }, description: { en: "Generate a responsive CSS clamp() rule from minimum and maximum rem sizes and viewport widths. Copy or download the CSS text.", ar: "\u0623\u0646\u0634\u0626 \u0642\u0627\u0639\u062F\u0629 CSS clamp() \u0645\u062A\u062C\u0627\u0648\u0628\u0629 \u0645\u0646 \u0623\u062D\u062C\u0627\u0645 rem \u0648\u0639\u0631\u0648\u0636 \u0634\u0627\u0634\u0629 \u062F\u0646\u064A\u0627 \u0648\u0639\u0644\u064A\u0627\u060C \u062B\u0645 \u0627\u0646\u0633\u062E \u0627\u0644\u0646\u0635 \u0623\u0648 \u0646\u0632\u0651\u0644\u0647." } },
    { id: "url-parser", group: "useful-tools", op: "urlParser", form: "urlParser", accept: "", files: 0, title: { en: "URL parser", ar: "\u0645\u062D\u0644\u0644 \u0627\u0644\u0631\u0648\u0627\u0628\u0637" }, description: { en: "Break an HTTP or HTTPS URL into its origin, host, path, query parameters and fragment. The parser does not open or fetch the destination.", ar: "\u0642\u0633\u0651\u0645 \u0631\u0627\u0628\u0637 HTTP \u0623\u0648 HTTPS \u0625\u0644\u0649 \u0627\u0644\u0623\u0635\u0644 \u0648\u0627\u0644\u0645\u0636\u064A\u0641 \u0648\u0627\u0644\u0645\u0633\u0627\u0631 \u0648\u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0648\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0623\u062E\u064A\u0631. \u0644\u0627 \u062A\u0641\u062A\u062D \u0627\u0644\u0623\u062F\u0627\u0629 \u0627\u0644\u0648\u062C\u0647\u0629 \u0623\u0648 \u062A\u062C\u0644\u0628\u0647\u0627." } },
    { id: "utm-builder", group: "useful-tools", op: "utmBuilder", form: "utmBuilder", accept: "", files: 0, title: { en: "UTM campaign link builder", ar: "\u0645\u0646\u0634\u0626 \u0631\u0648\u0627\u0628\u0637 \u062D\u0645\u0644\u0627\u062A UTM" }, description: { en: "Add or replace standard UTM source, medium and campaign parameters while preserving other destination query parameters. No URL is visited.", ar: "\u0623\u0636\u0641 \u0623\u0648 \u062D\u062F\u0651\u062B \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0645\u0635\u062F\u0631 \u0648\u0648\u0633\u064A\u0637 \u0648\u062D\u0645\u0644\u0629 UTM \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0628\u0642\u064A\u0629 \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0631\u0627\u0628\u0637 \u0627\u0644\u0648\u062C\u0647\u0629. \u0644\u0627 \u062A\u062A\u0645 \u0632\u064A\u0627\u0631\u0629 \u0623\u064A \u0631\u0627\u0628\u0637." } },
    { id: "color-contrast-checker", group: "useful-tools", op: "contrastChecker", form: "contrast", accept: "", files: 0, title: { en: "Color contrast checker", ar: "\u0641\u0627\u062D\u0635 \u062A\u0628\u0627\u064A\u0646 \u0627\u0644\u0623\u0644\u0648\u0627\u0646" }, description: { en: "Check the WCAG contrast ratio for two hex colors and see AA/AAA results for normal and large text. This is a color-pair calculation, not a full page audit.", ar: "\u0627\u0641\u062D\u0635 \u0646\u0633\u0628\u0629 \u062A\u0628\u0627\u064A\u0646 \u0644\u0648\u0646\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 hex \u0648\u0646\u062A\u0627\u0626\u062C WCAG AA/AAA \u0644\u0644\u0646\u0635 \u0627\u0644\u0639\u0627\u062F\u064A \u0648\u0627\u0644\u0643\u0628\u064A\u0631. \u0647\u0630\u0627 \u0641\u062D\u0635 \u0644\u0632\u0648\u062C \u0623\u0644\u0648\u0627\u0646 \u0648\u0644\u064A\u0633 \u062A\u062F\u0642\u064A\u0642\u064B\u0627 \u0643\u0627\u0645\u0644\u064B\u0627 \u0644\u0644\u0635\u0641\u062D\u0629." } },
    { id: "browser-info", group: "useful-tools", op: "browserInfo", form: "none", accept: "", files: 0, title: { en: "Browser information report", ar: "\u062A\u0642\u0631\u064A\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D" }, description: { en: "Create a local JSON report of selected browser, screen and locale properties. Review it before sharing; values vary by browser and device.", ar: "\u0623\u0646\u0634\u0626 \u062A\u0642\u0631\u064A\u0631 JSON \u0645\u062D\u0644\u064A\u064B\u0627 \u0639\u0646 \u0628\u0639\u0636 \u062E\u0635\u0627\u0626\u0635 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0648\u0627\u0644\u0634\u0627\u0634\u0629 \u0648\u0627\u0644\u0644\u063A\u0629. \u0631\u0627\u062C\u0639\u0647 \u0642\u0628\u0644 \u0645\u0634\u0627\u0631\u0643\u062A\u0647\u060C \u0641\u0642\u062F \u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u0642\u064A\u0645 \u0628\u0627\u062E\u062A\u0644\u0627\u0641 \u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u0627\u0644\u0645\u062A\u0635\u0641\u062D." } },
    { id: "break-even-calculator", group: "useful-tools", op: "breakEven", form: "breakEven", accept: "", files: 0, title: { en: "Break-even calculator", ar: "\u062D\u0627\u0633\u0628\u0629 \u0646\u0642\u0637\u0629 \u0627\u0644\u062A\u0639\u0627\u062F\u0644" }, description: { en: "Estimate units and revenue needed to cover fixed costs from a sale price and variable cost per unit; optionally estimate profit at a target sales volume. Use the same currency throughout.", ar: "\u0642\u062F\u0651\u0631 \u0639\u062F\u062F \u0627\u0644\u0648\u062D\u062F\u0627\u062A \u0648\u0627\u0644\u0625\u064A\u0631\u0627\u062F \u0627\u0644\u0644\u0627\u0632\u0645\u064A\u0646 \u0644\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u062A\u0643\u0627\u0644\u064A\u0641 \u0627\u0644\u062B\u0627\u0628\u062A\u0629 \u0645\u0646 \u0633\u0639\u0631 \u0627\u0644\u0628\u064A\u0639 \u0648\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0629\u060C \u0648\u0642\u062F\u0651\u0631 \u0627\u0644\u0631\u0628\u062D \u0639\u0646\u062F \u0639\u062F\u062F \u0645\u0633\u062A\u0647\u062F\u0641. \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0639\u0645\u0644\u0629 \u0646\u0641\u0633\u0647\u0627 \u0641\u064A \u0643\u0644 \u0627\u0644\u0645\u062F\u062E\u0644\u0627\u062A." } },
    { id: "cagr-calculator", group: "useful-tools", op: "cagr", form: "cagr", accept: "", files: 0, title: { en: "CAGR calculator", ar: "\u062D\u0627\u0633\u0628\u0629 \u0645\u0639\u062F\u0644 \u0627\u0644\u0646\u0645\u0648 \u0627\u0644\u0633\u0646\u0648\u064A \u0627\u0644\u0645\u0631\u0643\u0628" }, description: { en: "Estimate compound annual growth rate from positive beginning and ending values and a period in years. The result is a mathematical estimate, not investment advice.", ar: "\u0642\u062F\u0651\u0631 \u0645\u0639\u062F\u0644 \u0627\u0644\u0646\u0645\u0648 \u0627\u0644\u0633\u0646\u0648\u064A \u0627\u0644\u0645\u0631\u0643\u0628 \u0645\u0646 \u0642\u064A\u0645\u062A\u064A\u0646 \u0645\u0648\u062C\u0628\u062A\u064A\u0646 \u0648\u0641\u062A\u0631\u0629 \u0628\u0627\u0644\u0633\u0646\u0648\u0627\u062A. \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u062A\u0642\u062F\u064A\u0631 \u0631\u064A\u0627\u0636\u064A \u0648\u0644\u064A\u0633\u062A \u0646\u0635\u064A\u062D\u0629 \u0627\u0633\u062A\u062B\u0645\u0627\u0631\u064A\u0629." } },
    { id: "electricity-cost-calculator", group: "useful-tools", op: "electricityCost", form: "electricityCost", accept: "", files: 0, title: { en: "Electricity cost calculator", ar: "\u062D\u0627\u0633\u0628\u0629 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621" }, description: { en: "Estimate energy use and cost from device watts, hours per day, days, quantity and your own price per kWh. Use the same billing currency as your tariff.", ar: "\u0642\u062F\u0651\u0631 \u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0637\u0627\u0642\u0629 \u0648\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0645\u0646 \u0642\u062F\u0631\u0629 \u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0648\u0627\u0644\u0623\u064A\u0627\u0645 \u0648\u0627\u0644\u0639\u062F\u062F \u0648\u0633\u0639\u0631 \u0627\u0644\u0643\u064A\u0644\u0648\u0648\u0627\u0637 \u0633\u0627\u0639\u0629. \u0627\u0633\u062A\u062E\u062F\u0645 \u0639\u0645\u0644\u0629 \u0627\u0644\u062A\u0639\u0631\u0641\u0629 \u0646\u0641\u0633\u0647\u0627." } },
    { id: "freelance-rate-calculator", group: "useful-tools", op: "freelanceRate", form: "freelanceRate", accept: "", files: 0, title: { en: "Freelance hourly rate calculator", ar: "\u062D\u0627\u0633\u0628\u0629 \u0633\u0639\u0631 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u062D\u0631 \u0628\u0627\u0644\u0633\u0627\u0639\u0629" }, description: { en: "Estimate a minimum hourly rate from take-home income, annual business expenses, tax reserve and billable hours. Tax treatment and local rules are not included.", ar: "\u0642\u062F\u0651\u0631 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0633\u0639\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 \u0645\u0646 \u0635\u0627\u0641\u064A \u0627\u0644\u062F\u062E\u0644 \u0648\u0627\u0644\u0645\u0635\u0631\u0648\u0641\u0627\u062A \u0648\u0627\u062D\u062A\u064A\u0627\u0637\u064A \u0627\u0644\u0636\u0631\u0627\u0626\u0628 \u0648\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u062F\u0641\u0648\u0639\u0629. \u0644\u0627 \u062A\u0634\u0645\u0644 \u0627\u0644\u062D\u0633\u0628\u0629 \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0636\u0631\u064A\u0628\u064A\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629." } },
    { id: "iso-week-number", group: "useful-tools", op: "weekNumber", form: "isoWeek", accept: "", files: 0, title: { en: "ISO week number calculator", ar: "\u062D\u0627\u0633\u0628\u0629 \u0631\u0642\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 ISO" }, description: { en: "Find the ISO-8601 week and ISO year for a calendar date, including dates that fall into the previous or next ISO year.", ar: "\u0627\u0639\u0631\u0641 \u0631\u0642\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0648\u0627\u0644\u0633\u0646\u0629 \u0648\u0641\u0642 ISO-8601 \u0644\u0623\u064A \u062A\u0627\u0631\u064A\u062E\u060C \u0628\u0645\u0627 \u0641\u064A \u0630\u0644\u0643 \u0627\u0644\u0623\u064A\u0627\u0645 \u0627\u0644\u062A\u0627\u0628\u0639\u0629 \u0644\u0644\u0633\u0646\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629 \u0623\u0648 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0648\u0641\u0642 \u0645\u0639\u064A\u0627\u0631 ISO." } },
    { id: "weighted-average-calculator", group: "useful-tools", op: "weightedAverage", form: "weightedAverage", accept: "", files: 0, title: { en: "Weighted average calculator", ar: "\u062D\u0627\u0633\u0628\u0629 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0645\u0631\u062C\u062D" }, description: { en: "Calculate a weighted average from one value,weight pair per line. Weights must be non-negative and their total must be greater than zero.", ar: "\u0627\u062D\u0633\u0628 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0645\u0631\u062C\u062D \u0645\u0646 \u0623\u0632\u0648\u0627\u062C \u0642\u064A\u0645\u0629 \u0648\u0648\u0632\u0646\u060C \u0632\u0648\u062C \u0641\u064A \u0643\u0644 \u0633\u0637\u0631. \u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0627\u0644\u0623\u0648\u0632\u0627\u0646 \u0633\u0627\u0644\u0628\u0629 \u0648\u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u062C\u0645\u0648\u0639\u0647\u0627 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631." } },
    { id: "audio-info-statistics", group: "audio-editing", op: "audioInfoStatistics", form: "none", accept: "audio/*,.wav,.mp3,.m4a,.ogg,.flac,.webm", files: 1, title: { en: "Audio metadata and level report", ar: "\u062A\u0642\u0631\u064A\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Decode mono or stereo audio locally and report browser-decoded duration, sample rate and sampled peak/RMS levels. Limits: 100 MiB and 60 minutes. Embedded tags and original codec details are not inspected.", ar: "\u062D\u0644\u0651\u0644 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0623\u062D\u0627\u062F\u064A \u0623\u0648 \u0627\u0644\u0627\u0633\u062A\u0631\u064A\u0648 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u062F\u0629 \u0648\u0645\u0639\u062F\u0644 \u0627\u0644\u0639\u064A\u0646\u0627\u062A \u0648\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0630\u0631\u0648\u0629 \u0648RMS \u0627\u0644\u0645\u0623\u062E\u0648\u0630\u0629 \u0628\u0627\u0644\u0639\u064A\u0646\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629. \u0644\u0627 \u062A\u064F\u0641\u062D\u0635 \u0627\u0644\u0648\u0633\u0648\u0645 \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u0623\u0648 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0623\u0635\u0644\u064A." } },
    { id: "audio-waveform-viewer", group: "audio-editing", op: "audioWaveform", form: "none", accept: "audio/*,.wav,.mp3,.m4a,.ogg,.flac,.webm", files: 1, title: { en: "Audio waveform preview", ar: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0648\u062C\u0629 \u0627\u0644\u0635\u0648\u062A\u064A\u0629" }, description: { en: "Create a downloadable 1,600 px SVG amplitude-envelope preview for mono or stereo audio. Limits: 100 MiB and 60 minutes; it is not a spectrogram or frequency analysis.", ar: "\u0623\u0646\u0634\u0626 \u0645\u0639\u0627\u064A\u0646\u0629 SVG \u0628\u0639\u0631\u0636 1600 \u0628\u0643\u0633\u0644 \u0644\u063A\u0644\u0627\u0641 \u0633\u0639\u0629 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0623\u062D\u0627\u062F\u064A \u0623\u0648 \u0627\u0644\u0627\u0633\u062A\u0631\u064A\u0648. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629\u061B \u0648\u0644\u064A\u0633\u062A \u0645\u062E\u0637\u0637\u064B\u0627 \u0637\u064A\u0641\u064A\u064B\u0627 \u0623\u0648 \u062A\u062D\u0644\u064A\u0644\u064B\u0627 \u0644\u0644\u062A\u0631\u062F\u062F\u0627\u062A." } },
    { id: "audio-volume-adjuster", group: "audio-editing", op: "audioVolumeAdjust", form: "audioGain", accept: "audio/*,.wav,.mp3,.m4a,.ogg,.flac,.webm", files: 1, title: { en: "Audio volume adjuster", ar: "\u0636\u0628\u0637 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Apply a gain change from \u221240 to +20 dB and export 16-bit PCM WAV. Values exceeding full scale are clipped and may distort; limits: 100 MiB and 60 minutes.", ar: "\u0639\u062F\u0651\u0644 \u0627\u0644\u0643\u0633\u0628 \u0645\u0646 \u221240 \u0625\u0644\u0649 +20 dB \u0648\u0635\u062F\u0651\u0631 WAV PCM \u200F16-bit. \u062A\u064F\u0642\u0635 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u062A\u064A \u062A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062F \u0627\u0644\u0643\u0627\u0645\u0644 \u0648\u0642\u062F \u062A\u0633\u0628\u0628 \u062A\u0634\u0648\u064A\u0647\u064B\u0627\u061B \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629." } },
    { id: "audio-merger", group: "audio-editing", op: "audioMerge", form: "none", accept: "audio/*,.wav,.mp3,.m4a,.ogg,.flac,.webm", files: 2, title: { en: "Merge audio files", ar: "\u062F\u0645\u062C \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Join 2\u20138 mono or stereo audio files in selected order when all files share the same sample rate and channel count. Limits: 100 MiB total input, 60 minutes combined duration and 96 MiB decoded PCM.", ar: "\u0627\u062F\u0645\u062C \u0645\u0646 \u0645\u0644\u0641\u064A\u0646 \u0625\u0644\u0649 8 \u0645\u0644\u0641\u0627\u062A \u0635\u0648\u062A \u0623\u062D\u0627\u062F\u064A \u0623\u0648 \u0627\u0633\u062A\u0631\u064A\u0648 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u062D\u062F\u062F \u0625\u0630\u0627 \u062A\u0637\u0627\u0628\u0642 \u0645\u0639\u062F\u0644 \u0627\u0644\u0639\u064A\u0646\u0627\u062A \u0648\u0639\u062F\u062F \u0627\u0644\u0642\u0646\u0648\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u064860 \u062F\u0642\u064A\u0642\u0629 \u064896 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u0644\u0630\u0627\u0643\u0631\u0629 PCM \u0627\u0644\u0645\u0641\u0643\u0648\u0643\u0629." } },
    { id: "audio-reverser", group: "audio-editing", op: "audioReverse", form: "none", accept: "audio/*,.wav,.mp3,.m4a,.ogg,.flac,.webm", files: 1, title: { en: "Reverse audio", ar: "\u0639\u0643\u0633 \u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Reverse mono or stereo samples and export a new 16-bit PCM WAV without changing duration or sample rate. Limits: 100 MiB and 60 minutes.", ar: "\u0627\u0639\u0643\u0633 \u0639\u064A\u0646\u0627\u062A \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0623\u062D\u0627\u062F\u064A \u0623\u0648 \u0627\u0644\u0627\u0633\u062A\u0631\u064A\u0648 \u0648\u0635\u062F\u0651\u0631 WAV PCM \u200F16-bit \u062C\u062F\u064A\u062F\u064B\u0627 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u062F\u0629 \u0623\u0648 \u0645\u0639\u062F\u0644 \u0627\u0644\u0639\u064A\u0646\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629." } },
    { id: "audio-speed-changer", group: "audio-editing", op: "audioSpeedChange", form: "audioSpeedChange", accept: "audio/*,.wav,.mp3,.m4a,.ogg,.flac,.webm", files: 1, title: { en: "Audio speed changer", ar: "\u062A\u063A\u064A\u064A\u0631 \u0633\u0631\u0639\u0629 \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Set playback speed from 0.5\xD7 to 2\xD7 by changing the WAV sample rate. This also changes pitch; pitch preservation is not supported. Limits: 100 MiB, 60 minutes and 8\u2013192 kHz output.", ar: "\u063A\u064A\u0651\u0631 \u0633\u0631\u0639\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0645\u0646 0.5\xD7 \u0625\u0644\u0649 2\xD7 \u0628\u062A\u0639\u062F\u064A\u0644 \u0645\u0639\u062F\u0644 \u0639\u064A\u0646\u0627\u062A WAV\u060C \u0645\u0627 \u064A\u063A\u064A\u0651\u0631 \u0637\u0628\u0642\u0629 \u0627\u0644\u0635\u0648\u062A \u0623\u064A\u0636\u064B\u0627\u061B \u0648\u0644\u0627 \u064A\u062A\u0648\u0641\u0631 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0637\u0628\u0642\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629 \u0648\u0645\u0639\u062F\u0644 \u0625\u062E\u0631\u0627\u062C 8\u2013192 \u0643\u064A\u0644\u0648\u0647\u0631\u062A\u0632." } },
    { id: "audio-silence-remover", group: "audio-editing", op: "audioSilenceRemove", form: "audioSilenceRemove", accept: "audio/*,.wav,.mp3,.m4a,.ogg,.flac,.webm", files: 1, title: { en: "Remove silence from audio", ar: "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0635\u0645\u062A \u0645\u0646 \u0627\u0644\u0635\u0648\u062A" }, description: { en: "Detect and remove low-level regions using 100 ms RMS windows, then fade cut edges for 5 ms. Boundaries are approximate; wanted quiet speech may be removed. Limits: 100 MiB and 60 minutes.", ar: "\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0645\u0646\u062E\u0641\u0636\u0629 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0628\u0646\u0648\u0627\u0641\u0630 RMS \u0645\u062F\u062A\u0647\u0627 100 \u0645\u0644\u0644\u064A \u062B\u0627\u0646\u064A\u0629 \u0648\u0627\u062D\u0630\u0641\u0647\u0627\u060C \u0645\u0639 \u062A\u0644\u0627\u0634\u064A 5 \u0645\u0644\u0644\u064A \u062B\u0627\u0646\u064A\u0629 \u0639\u0646\u062F \u0627\u0644\u0642\u0635. \u0627\u0644\u062D\u062F\u0648\u062F \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0648\u0642\u062F \u064A\u064F\u062D\u0630\u0641 \u0643\u0644\u0627\u0645 \u0647\u0627\u062F\u0626 \u0645\u0631\u063A\u0648\u0628. \u0627\u0644\u062D\u062F\u0648\u062F: 100 \u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A \u064860 \u062F\u0642\u064A\u0642\u0629." } }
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
  imageWebp: [number("quality", "WebP quality (0\u20131)", "\u062C\u0648\u062F\u0629 WebP (\u0645\u0646 0 \u0625\u0644\u0649 1)", "0.8", 0, 1, 0.05), number("maxWidth", "Maximum width (px)", "\u0623\u0642\u0635\u0649 \u0639\u0631\u0636 (\u0628\u0643\u0633\u0644)", "10000", 1, 1e4), number("maxHeight", "Maximum height (px)", "\u0623\u0642\u0635\u0649 \u0627\u0631\u062A\u0641\u0627\u0639 (\u0628\u0643\u0633\u0644)", "10000", 1, 1e4)],
  imageQuality: [number("quality", "JPEG/WebP quality (0.1\u20131)", "\u062C\u0648\u062F\u0629 JPEG/WebP (0.1\u20131)", "0.92", 0.1, 1, 0.01)],
  renderPages: [text("pages", "Pages to render", "\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062A\u062D\u0648\u064A\u0644\u0647\u0627", "all", P("e.g. 1-3,5 or all", "\u0645\u062B\u0627\u0644: 1-3\u060C5 \u0623\u0648 all")), select("scale", "Render scale", "\u062F\u0642\u0629 \u0627\u0644\u0639\u0631\u0636", [["1", "Standard (1\xD7)", "\u0642\u064A\u0627\u0633\u064A\u0629 (1\xD7)"], ["1.5", "High (1.5\xD7)", "\u0645\u0631\u062A\u0641\u0639\u0629 (1.5\xD7)"], ["2", "Very high (2\xD7)", "\u0639\u0627\u0644\u064A\u0629 \u062C\u062F\u064B\u0627 (2\xD7)"]], "1.5")],
  pdfExtractImages: [text("pages", "Pages to scan", "\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0641\u062D\u0635\u0647\u0627", "all", P("e.g. 1-3,5 or all", "\u0645\u062B\u0627\u0644: 1-3\u060C5 \u0623\u0648 all"))],
  pdfTextSearch: [text("phrase", "Literal phrase to search", "\u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u0627\u0644\u062D\u0631\u0641\u064A\u0629 \u0644\u0644\u0628\u062D\u062B"), text("pages", "Pages to search", "\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0627\u0644\u0628\u062D\u062B \u0641\u064A\u0647\u0627", "all", P("e.g. 1-3,5 or all", "\u0645\u062B\u0627\u0644: 1-3\u060C5 \u0623\u0648 all")), select("caseSensitive", "Case sensitive", "\u0645\u0637\u0627\u0628\u0642\u0629 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641", [["no", "No", "\u0644\u0627"], ["yes", "Yes", "\u0646\u0639\u0645"]], "no")],
  splitPages: [area("groups", "Page groups (separate with semicolons)", "\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A (\u0627\u0641\u0635\u0644 \u0628\u064A\u0646\u0647\u0627 \u0628\u0641\u0627\u0635\u0644\u0629 \u0645\u0646\u0642\u0648\u0637\u0629)", "", P("1-3; 4-7; 8-end", "1-3\u061B 4-7\u061B 8-end"))],
  pageList: [text("pages", "Page numbers", "\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A", "1", P("e.g. 1,3-5", "\u0645\u062B\u0627\u0644: 1\u060C3-5"))],
  pageOrder: [text("order", "New page order", "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062C\u062F\u064A\u062F", "1,2,3", P("List every page once, e.g. 3,1,2", "\u0627\u0643\u062A\u0628 \u0643\u0644 \u0635\u0641\u062D\u0629 \u0645\u0631\u0629\u060C \u0645\u062B\u0627\u0644: 3\u060C1\u060C2"))],
  pdfInterleave: [select("backOrder", "Back-page scan order", "\u062A\u0631\u062A\u064A\u0628 \u0645\u0633\u062D \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062E\u0644\u0641\u064A\u0629", [["forward", "Already in document order", "\u0645\u0631\u062A\u0628\u0629 \u0628\u0627\u0644\u0641\u0639\u0644 \u062D\u0633\u0628 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u0633\u062A\u0646\u062F"], ["reverse", "Scanned in reverse order", "\u0645\u0645\u0633\u0648\u062D\u0629 \u0628\u062A\u0631\u062A\u064A\u0628 \u0645\u0639\u0643\u0648\u0633"]], "forward")],
  pdfNUp: [select("pagesPerSheet", "Pages per sheet", "\u0639\u062F\u062F \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0648\u0631\u0642\u0629", [["2", "2 pages (side by side)", "\u0635\u0641\u062D\u062A\u0627\u0646 (\u062C\u0646\u0628\u064B\u0627 \u0625\u0644\u0649 \u062C\u0646\u0628)"], ["4", "4 pages (2 \xD7 2)", "4 \u0635\u0641\u062D\u0627\u062A (2 \xD7 2)"]], "2"), select("paper", "Paper size", "\u0645\u0642\u0627\u0633 \u0627\u0644\u0648\u0631\u0642", [["a4", "A4", "A4"], ["letter", "Letter", "Letter"]], "a4"), select("orientation", "Sheet orientation", "\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0648\u0631\u0642\u0629", [["auto", "Automatic", "\u062A\u0644\u0642\u0627\u0626\u064A"], ["portrait", "Portrait", "\u0639\u0645\u0648\u062F\u064A"], ["landscape", "Landscape", "\u0623\u0641\u0642\u064A"]], "auto"), number("gap", "Gap (PDF points)", "\u0627\u0644\u0641\u0627\u0635\u0644 (\u0646\u0642\u0627\u0637 PDF)", "12", 0, 72, 1)],
  pdfBooklet: [select("paper", "Paper size", "\u0645\u0642\u0627\u0633 \u0627\u0644\u0648\u0631\u0642", [["a4", "A4", "A4"], ["letter", "Letter", "Letter"]], "a4"), number("gap", "Outer and center margins (PDF points)", "\u0627\u0644\u0647\u0648\u0627\u0645\u0634 \u0648\u0627\u0644\u0641\u0627\u0635\u0644 (\u0646\u0642\u0627\u0637 PDF)", "12", 0, 72, 1)],
  pdfLongImage: [number("width", "Output width (px)", "\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0646\u0627\u062A\u062C\u0629 (\u0628\u0643\u0633\u0644)", "1000", 320, 2400, 50)],
  duplicatePages: [number("copies", "Copies of each page", "\u0639\u062F\u062F \u0646\u0633\u062E \u0643\u0644 \u0635\u0641\u062D\u0629", "2", 2, 100)],
  pdfRotate: [text("pages", "Pages to rotate", "\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062A\u062F\u0648\u064A\u0631\u0647\u0627", "all", P("e.g. 1-3,5 or all", "\u0645\u062B\u0627\u0644: 1-3\u060C5 \u0623\u0648 all")), select("rotation", "Clockwise rotation", "\u0627\u0644\u062A\u062F\u0648\u064A\u0631 \u0645\u0639 \u0639\u0642\u0627\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0629", angleOptions, "90")],
  pageNumbers: [number("start", "Starting number", "\u0631\u0642\u0645 \u0627\u0644\u0628\u062F\u0627\u064A\u0629", "1", 1, 999999), number("fontSize", "Font size", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637", "12", 6, 36), select("position", "Position", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right")],
  batesNumbering: [text("prefix", "Bates prefix", "\u0628\u0627\u062F\u0626\u0629 Bates", "BMO-"), number("start", "Starting number", "\u0631\u0642\u0645 \u0627\u0644\u0628\u062F\u0627\u064A\u0629", "1", 1, 999999999), number("digits", "Minimum digits", "\u0639\u062F\u062F \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u062F\u0646\u0649", "6", 1, 20), text("format", "Format ({prefix}, {number})", "\u0627\u0644\u062A\u0646\u0633\u064A\u0642 ({prefix}\u060C {number})", "{prefix}{number}"), number("fontSize", "Font size", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637", "10", 6, 36), select("position", "Position", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right")],
  watermark: [text("watermark", "Watermark text", "\u0646\u0635 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0627\u0626\u064A\u0629", "DRAFT"), number("opacity", "Opacity (%)", "\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 (%)", "22", 5, 60), number("fontSize", "Font size", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637", "48", 12, 100)],
  pdfImageWatermark: [number("opacity", "Opacity (%)", "\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 (%)", "30", 0, 100, 1), number("widthPct", "Image width (% of page)", "\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631\u0629 (% \u0645\u0646 \u0627\u0644\u0635\u0641\u062D\u0629)", "25", 5, 80, 1), select("position", "Position", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "center")],
  headerFooter: [text("header", "Header text (optional)", "\u0646\u0635 \u0627\u0644\u062A\u0631\u0648\u064A\u0633\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), text("footer", "Footer text (optional)", "\u0646\u0635 \u0627\u0644\u062A\u0630\u064A\u064A\u0644 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), select("numberPages", "Add page number to footer", "\u0625\u0636\u0627\u0641\u0629 \u0631\u0642\u0645 \u0627\u0644\u0635\u0641\u062D\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0630\u064A\u064A\u0644", [["no", "No", "\u0644\u0627"], ["yes", "Yes", "\u0646\u0639\u0645"]], "no")],
  blankPages: [number("beforePage", "Insert before page number", "\u0623\u062F\u0631\u062C \u0642\u0628\u0644 \u0631\u0642\u0645 \u0627\u0644\u0635\u0641\u062D\u0629", "1", 1, 1e5), number("count", "Blank pages to insert", "\u0639\u062F\u062F \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0641\u0627\u0631\u063A\u0629", "1", 1, 20)],
  pdfMargins: [number("margin", "Crop margin (PDF points)", "\u0645\u0642\u062F\u0627\u0631 \u0627\u0644\u0642\u0635 (\u0646\u0642\u0627\u0637 PDF)", "24", 0, 300)],
  pdfMetadata: [text("title", "Title", "\u0627\u0644\u0639\u0646\u0648\u0627\u0646"), text("author", "Author", "\u0627\u0644\u0645\u0624\u0644\u0641"), text("subject", "Subject", "\u0627\u0644\u0645\u0648\u0636\u0648\u0639"), text("keywords", "Keywords (comma-separated)", "\u0643\u0644\u0645\u0627\u062A \u0645\u0641\u062A\u0627\u062D\u064A\u0629 (\u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0641\u0648\u0627\u0635\u0644)")],
  pdfFormValues: [area("values", "Field values as JSON", "\u0642\u064A\u0645 \u0627\u0644\u062D\u0642\u0648\u0644 \u0628\u0635\u064A\u063A\u0629 JSON", "{}", P('{"field-name":"value"}', '{"\u0627\u0633\u0645-\u0627\u0644\u062D\u0642\u0644":"\u0627\u0644\u0642\u064A\u0645\u0629"}'))],
  pdfQuality: [select("scale", "Render scale", "\u062F\u0642\u0629 \u0627\u0644\u0639\u0631\u0636", [["0.7", "Low (smaller)", "\u0645\u0646\u062E\u0641\u0636\u0629 (\u0623\u0635\u063A\u0631)"], ["1", "Balanced", "\u0645\u062A\u0648\u0627\u0632\u0646\u0629"], ["1.4", "High (larger)", "\u0645\u0631\u062A\u0641\u0639\u0629 (\u0623\u0643\u0628\u0631)"]], "0.7"), number("quality", "JPEG quality (%)", "\u062C\u0648\u062F\u0629 JPEG (%)", "72", 25, 95)],
  pdfTargetSize: [number("targetMiB", "Target output size (MiB)", "\u062D\u062C\u0645 \u0627\u0644\u0625\u062E\u0631\u0627\u062C \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641 (\u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A)", "5", 0.1, 64, 0.1)],
  pdfProtect: [password("password", "New PDF password", "\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 PDF \u0627\u0644\u062C\u062F\u064A\u062F\u0629", "new-password"), password("confirmPassword", "Confirm password", "\u062A\u0623\u0643\u064A\u062F \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", "new-password")],
  pdfUnlock: [password("password", "Current PDF password", "\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 PDF \u0627\u0644\u062D\u0627\u0644\u064A\u0629", "current-password")],
  textInput: [area("text", "Text to convert", "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062A\u062D\u0648\u064A\u0644\u0647", "", P("Paste or type your content here\u2026", "\u0627\u0644\u0635\u0642 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0623\u0648 \u0627\u0643\u062A\u0628\u0647 \u0647\u0646\u0627\u2026"))],
  epubSource: [text("title", "Book title", "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u062A\u0627\u0628", "My book"), text("language", "Language tag", "\u0631\u0645\u0632 \u0627\u0644\u0644\u063A\u0629", "en", P("e.g. en, ar, en-US", "\u0645\u062B\u0627\u0644: en \u0623\u0648 ar \u0623\u0648 en-US")), select("format", "Source format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u0645\u0635\u062F\u0631", [["text", "Plain text", "\u0646\u0635 \u0639\u0627\u062F\u064A"], ["markdown", "Basic Markdown", "Markdown \u0623\u0633\u0627\u0633\u064A"]], "text"), area("source", "Book content", "\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0643\u062A\u0627\u0628", "", P("Paste text or basic Markdown\u2026", "\u0627\u0644\u0635\u0642 \u0646\u0635\u064B\u0627 \u0623\u0648 Markdown \u0623\u0633\u0627\u0633\u064A\u064B\u0627\u2026"))],
  sheetName: [text("sheet", "Worksheet name (blank = first sheet)", "\u0627\u0633\u0645 \u0627\u0644\u0648\u0631\u0642\u0629 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0623\u0648\u0644\u0649)")],
  sqlTableName: [text("tableName", "SQL table name", "\u0627\u0633\u0645 \u062C\u062F\u0648\u0644 SQL", "data")],
  splitRows: [number("rowsPerFile", "Rows per output file", "\u0639\u062F\u062F \u0627\u0644\u0635\u0641\u0648\u0641 \u0641\u064A \u0643\u0644 \u0645\u0644\u0641", "500", 1, 1e5)],
  csvFilter: [text("filterColumn", "Filter column heading (optional)", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0627\u0644\u062A\u0635\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), text("contains", "Keep rows containing (optional)", "\u0627\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062A\u064A \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), text("sortColumn", "Sort by column heading (optional)", "\u0631\u062A\u0651\u0628 \u062D\u0633\u0628 \u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), select("sortDirection", "Sort direction", "\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u062A\u0631\u062A\u064A\u0628", [["asc", "A to Z / low to high", "\u0623 \u0625\u0644\u0649 \u064A / \u062A\u0635\u0627\u0639\u062F\u064A"], ["desc", "Z to A / high to low", "\u064A \u0625\u0644\u0649 \u0623 / \u062A\u0646\u0627\u0632\u0644\u064A"]], "asc")],
  csvKey: [text("keyColumn", "Key column heading", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0641\u062A\u0627\u062D")],
  csvJoin: [text("leftKey", "Key column in first file", "\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0648\u0644"), text("rightKey", "Key column in second file", "\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u062B\u0627\u0646\u064A"), select("joinType", "Join type", "\u0646\u0648\u0639 \u0627\u0644\u0631\u0628\u0637", [["left", "Left (keep all first-file rows)", "\u0623\u064A\u0633\u0631 (\u0627\u062D\u062A\u0641\u0638 \u0628\u0643\u0644 \u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0648\u0644)"], ["inner", "Inner (matching rows only)", "\u062F\u0627\u062E\u0644\u064A (\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629 \u0641\u0642\u0637)"], ["full", "Full (keep unmatched rows from both)", "\u0643\u0627\u0645\u0644 (\u0627\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0635\u0641\u0648\u0641 \u063A\u064A\u0631 \u0627\u0644\u0645\u062A\u0637\u0627\u0628\u0642\u0629 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641\u064A\u0646)"]], "left")],
  imageCrop: [number("x", "Left (px)", "\u0645\u0646 \u0627\u0644\u064A\u0633\u0627\u0631 (\u0628\u0643\u0633\u0644)", "0"), number("y", "Top (px)", "\u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649 (\u0628\u0643\u0633\u0644)", "0"), number("width", "Crop width (px; 0 = full)", "\u0639\u0631\u0636 \u0627\u0644\u0642\u0635 (\u0628\u0643\u0633\u0644\u061B 0 = \u0643\u0627\u0645\u0644)", "0"), number("height", "Crop height (px; 0 = full)", "0 = \u0643\u0627\u0645\u0644", "0")],
  imageCircleCrop: [],
  imageBatchCrop: [select("aspectRatio", "Aspect ratio", "\u0646\u0633\u0628\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F", [["1:1", "1:1 square", "1:1 \u0645\u0631\u0628\u0639"], ["4:3", "4:3 landscape", "4:3 \u0623\u0641\u0642\u064A"], ["3:4", "3:4 portrait", "3:4 \u0631\u0623\u0633\u064A"], ["16:9", "16:9 landscape", "16:9 \u0623\u0641\u0642\u064A"], ["9:16", "9:16 portrait", "9:16 \u0631\u0623\u0633\u064A"]], "1:1")],
  imageBase64: [select("format", "Output type", "\u0646\u0648\u0639 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["base64", "Base64 text", "\u0646\u0635 Base64"], ["data-url", "Image data URL", "\u0631\u0627\u0628\u0637 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0635\u0648\u0631\u0629"], ["html-img", "Standalone HTML image", "\u0635\u0648\u0631\u0629 HTML \u0645\u0633\u062A\u0642\u0644\u0629"]], "data-url")],
  imageHalftone: [number("cellSize", "Dot spacing (px)", "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u064A\u0646 \u0627\u0644\u0646\u0642\u0627\u0637 (\u0628\u0643\u0633\u0644)", "10", 8, 40, 1), color("inkColor", "Dot color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0642\u0627\u0637", "#111827"), color("paperColor", "Paper color", "\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#ffffff")],
  passportGrid: [select("photoSize", "Photo dimensions", "\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631\u0629", [["us-2x2", "2 \xD7 2 in (US-style)", "2 \xD7 2 \u0628\u0648\u0635\u0629 (\u0627\u0644\u0646\u0645\u0637 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A)"], ["35x45mm", "35 \xD7 45 mm", "35 \xD7 45 \u0645\u0645"], ["50x70mm", "50 \xD7 70 mm", "50 \xD7 70 \u0645\u0645"]], "us-2x2"), select("sheetSize", "Paper size", "\u062D\u062C\u0645 \u0627\u0644\u0648\u0631\u0642", [["4x6in", "4 \xD7 6 in photo paper", "\u0648\u0631\u0642 \u0635\u0648\u0631 4 \xD7 6 \u0628\u0648\u0635\u0629"], ["5x7in", "5 \xD7 7 in", "5 \xD7 7 \u0628\u0648\u0635\u0629"], ["a4", "A4", "A4"], ["letter", "US Letter", "\u062E\u0637\u0627\u0628 \u0623\u0645\u0631\u064A\u0643\u064A"]], "4x6in"), number("copies", "Number of copies", "\u0639\u062F\u062F \u0627\u0644\u0646\u0633\u062E", "6", 1, 100), number("gapMm", "Spacing (mm)", "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 (\u0645\u0645)", "2", 0, 10, 0.5)],
  imageAscii: [number("columns", "Output width (characters)", "\u0639\u0631\u0636 \u0627\u0644\u0625\u062E\u0631\u0627\u062C (\u0639\u062F\u062F \u0627\u0644\u0623\u062D\u0631\u0641)", "100", 20, 240, 1), select("ramp", "Character set", "\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0623\u062D\u0631\u0641", [["classic", "Classic", "\u0643\u0644\u0627\u0633\u064A\u0643\u064A"], ["blocks", "Block shades", "\u062A\u0638\u0644\u064A\u0644 \u0628\u0627\u0644\u0645\u0631\u0628\u0639\u0627\u062A"], ["dots", "Dots", "\u0646\u0642\u0627\u0637"]], "classic"), select("brightness", "Brightness", "\u0627\u0644\u0633\u0637\u0648\u0639", [["normal", "Normal", "\u0639\u0627\u062F\u064A"], ["inverted", "Inverted", "\u0645\u0639\u0643\u0648\u0633"]], "normal")],
  imageDuplicates: [number("maxDistance", "Maximum hash distance (0\u201364)", "\u0623\u0642\u0635\u0649 \u0645\u0633\u0627\u0641\u0629 \u0644\u0644\u0628\u0635\u0645\u0629 (0\u201364)", "6", 0, 64, 1), select("format", "Report format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u062A\u0642\u0631\u064A\u0631", [["txt", "Text report", "\u062A\u0642\u0631\u064A\u0631 \u0646\u0635\u064A"], ["json", "JSON report", "\u062A\u0642\u0631\u064A\u0631 JSON"]], "txt")],
  spriteSheet: [number("cellWidth", "Cell width (px)", "\u0639\u0631\u0636 \u0627\u0644\u062E\u0644\u064A\u0629 (\u0628\u0643\u0633\u0644)", "128", 16, 512, 1), number("cellHeight", "Cell height (px)", "\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u062E\u0644\u064A\u0629 (\u0628\u0643\u0633\u0644)", "128", 16, 512, 1), number("columns", "Grid columns", "\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0634\u0628\u0643\u0629", "8", 1, 16, 1), number("gapPx", "Spacing (px)", "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 (\u0628\u0643\u0633\u0644)", "0", 0, 32, 1), select("fit", "Image fit", "\u0645\u0644\u0627\u0621\u0645\u0629 \u0627\u0644\u0635\u0648\u0631\u0629", [["contain", "Contain, no crop", "\u0627\u062D\u062A\u0648\u0627\u0621 \u062F\u0648\u0646 \u0642\u0635"], ["cover", "Cover and center-crop", "\u0645\u0644\u0621 \u0645\u0639 \u0642\u0635 \u0645\u0631\u0643\u0632\u064A"], ["stretch", "Stretch to cell", "\u062A\u0645\u062F\u064A\u062F \u0644\u0645\u0644\u0621 \u0627\u0644\u062E\u0644\u064A\u0629"]], "contain"), select("background", "Sheet background", "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0648\u0631\u0642\u0629", [["transparent", "Transparent", "\u0634\u0641\u0627\u0641\u0629"], ["white", "White", "\u0628\u064A\u0636\u0627\u0621"]], "transparent")],
  socialImagePack: [select("fit", "Image fit", "\u0645\u0644\u0627\u0621\u0645\u0629 \u0627\u0644\u0635\u0648\u0631\u0629", [["cover", "Cover and center-crop", "\u0645\u0644\u0621 \u0645\u0639 \u0642\u0635 \u0645\u0631\u0643\u0632\u064A"], ["contain", "Contain, no crop", "\u0627\u062D\u062A\u0648\u0627\u0621 \u062F\u0648\u0646 \u0642\u0635"], ["stretch", "Stretch to size", "\u062A\u0645\u062F\u064A\u062F \u0644\u0644\u062D\u062C\u0645"]], "cover"), color("background", "Letterbox background", "\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#ffffff")],
  imageRotate: [select("angle", "Rotation", "\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u062A\u062F\u0648\u064A\u0631", angleOptions, "90")],
  imageBatchRotate: [select("angle", "Rotation", "\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u062A\u062F\u0648\u064A\u0631", angleOptions, "90")],
  imageBatchRotateFree: [number("degrees", "Rotation (0\u2013359\xB0)", "\u0627\u0644\u062A\u062F\u0648\u064A\u0631 (0\u2013359\xB0)", "45", 0, 359, 1)],
  imageBatchFilter: [select("filter", "Filter", "\u0627\u0644\u0641\u0644\u062A\u0631", [["grayscale", "Grayscale", "\u062A\u062F\u0631\u062C\u0627\u062A \u0631\u0645\u0627\u062F\u064A\u0629"], ["sepia", "Sepia", "\u0633\u064A\u0628\u064A\u0627"], ["invert", "Invert colors", "\u0639\u0643\u0633 \u0627\u0644\u0623\u0644\u0648\u0627\u0646"]], "grayscale"), number("amount", "Filter amount (%)", "\u0642\u0648\u0629 \u0627\u0644\u0641\u0644\u062A\u0631 (%)", "100", 0, 100, 1)],
  imageBatchPadding: [number("padding", "Padding (px)", "\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0625\u0636\u0627\u0641\u064A\u0629 (\u0628\u0643\u0633\u0644)", "24", 0, 500, 1), color("color", "Canvas color", "\u0644\u0648\u0646 \u0627\u0644\u0645\u0633\u0627\u062D\u0629", "#ffffff")],
  imageBatchRounded: [number("radius", "Corner radius (px)", "\u0646\u0635\u0641 \u0642\u0637\u0631 \u0627\u0644\u0632\u0627\u0648\u064A\u0629 (\u0628\u0643\u0633\u0644)", "32", 0, 500, 1)],
  imageBatchFillBackground: [color("color", "Background color", "\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#ffffff")],
  imageBatchBrightness: [number("amount", "Brightness (%)", "\u0627\u0644\u0633\u0637\u0648\u0639 (%)", "100", 0, 300, 1)],
  imageBatchContrast: [number("amount", "Contrast (%)", "\u0627\u0644\u062A\u0628\u0627\u064A\u0646 (%)", "100", 0, 300, 1)],
  imageBatchSaturation: [number("amount", "Saturation (%)", "\u0627\u0644\u062A\u0634\u0628\u0639 (%)", "100", 0, 300, 1)],
  imageBatchHue: [number("degrees", "Hue shift (\u2212180\xB0 to 180\xB0)", "\u0625\u0632\u0627\u062D\u0629 \u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646 (\u2212180\xB0 \u0625\u0644\u0649 180\xB0)", "45", -180, 180, 1)],
  imageBatchBlur: [number("radius", "Blur radius (px)", "\u0646\u0635\u0641 \u0642\u0637\u0631 \u0627\u0644\u062A\u0645\u0648\u064A\u0647 (\u0628\u0643\u0633\u0644)", "5", 0, 30, 1)],
  imageBatchPixelate: [number("block", "Pixel block size (px)", "\u062D\u062C\u0645 \u0643\u062A\u0644\u0629 \u0627\u0644\u0628\u0643\u0633\u0644 (\u0628\u0643\u0633\u0644)", "12", 2, 80, 1)],
  imageBatchTrimTransparent: [number("alphaThreshold", "Minimum alpha to keep (0\u2013254)", "\u0623\u062F\u0646\u0649 \u0623\u0644\u0641\u0627 \u0644\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0627\u0644\u0628\u0643\u0633\u0644 (0\u2013254)", "0", 0, 254, 1)],
  imageBatchRemoveMetadata: [],
  imageBatchAlphaMask: [],
  imageBatchColorReplace: [color("targetColor", "Color to replace", "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0627\u0633\u062A\u0628\u062F\u0627\u0644\u0647", "#00ff00"), color("replacementColor", "Replacement color", "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0628\u062F\u064A\u0644", "#ffffff"), number("tolerance", "RGB distance tolerance (0\u2013442)", "\u0647\u0627\u0645\u0634 \u0645\u0633\u0627\u0641\u0629 RGB (0\u2013442)", "35", 0, 442, 1)],
  imageBatchChromaKey: [color("color", "Color to make transparent", "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0639\u0644\u0647 \u0634\u0641\u0627\u0641\u064B\u0627", "#00ff00"), number("tolerance", "Color tolerance", "\u0647\u0627\u0645\u0634 \u0627\u0644\u0644\u0648\u0646", "45", 0, 180, 1)],
  imageBatchSharpen: [],
  imageBatchThreshold: [number("threshold", "Luminance cutoff (0\u2013255)", "\u062D\u062F \u0627\u0644\u0633\u0637\u0648\u0639 (0\u2013255)", "128", 0, 255, 1)],
  imageBatchDuotone: [color("shadow", "Shadow color", "\u0644\u0648\u0646 \u0627\u0644\u0638\u0644\u0627\u0644", "#1d4ed8"), color("highlight", "Highlight color", "\u0644\u0648\u0646 \u0627\u0644\u0625\u0636\u0627\u0621\u0627\u062A", "#fef3c7")],
  imageBatchPosterize: [number("levels", "Color levels per channel (2\u201316)", "\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646 \u0644\u0643\u0644 \u0642\u0646\u0627\u0629 (2\u201316)", "5", 2, 16, 1)],
  imageBatchGamma: [number("gamma", "Gamma (0.1\u20134)", "\u062C\u0627\u0645\u0627 (0.1\u20134)", "1.2", 0.1, 4, 0.1)],
  imageBatchSolarize: [number("threshold", "Solarize threshold (0\u2013255)", "\u062D\u062F \u0627\u0644\u0633\u0648\u0644\u0627\u0631\u064A\u0632 (0\u2013255)", "128", 0, 255, 1)],
  imageBatchEmboss: [],
  imageBatchEdge: [number("threshold", "Edge visibility threshold (0\u2013255)", "\u062D\u062F \u0638\u0647\u0648\u0631 \u0627\u0644\u062D\u0648\u0627\u0641 (0\u2013255)", "32", 0, 255, 1)],
  imageBatchGrain: [number("strength", "Grain strength (%)", "\u0642\u0648\u0629 \u0627\u0644\u062A\u062D\u0628\u0628 (%)", "35", 0, 100, 1)],
  imageBatchPhotoFilter: [select("filter", "Photo filter", "\u0641\u0644\u062A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629", [["noir", "Noir", "\u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F \u0633\u064A\u0646\u0645\u0627\u0626\u064A"], ["warm", "Warm", "\u062F\u0627\u0641\u0626"], ["cool", "Cool", "\u0628\u0627\u0631\u062F"], ["matte", "Matte", "\u0645\u0637\u0641\u064A"], ["vintage", "Vintage", "\u0643\u0644\u0627\u0633\u064A\u0643\u064A"]], "warm")],
  imageBatchSketch: [number("threshold", "Sketch line threshold (0\u2013255)", "\u062D\u062F \u062E\u0637\u0648\u0637 \u0627\u0644\u0631\u0633\u0645 (0\u2013255)", "28", 0, 255, 1)],
  imageBatchVignette: [number("strength", "Vignette strength (%)", "\u0642\u0648\u0629 \u0627\u0644\u062A\u0638\u0644\u064A\u0644 (%)", "55", 0, 100, 1)],
  imageFlip: [select("axis", "Flip direction", "\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0642\u0644\u0628", [["horizontal", "Horizontal", "\u0623\u0641\u0642\u064A"], ["vertical", "Vertical", "\u0639\u0645\u0648\u062F\u064A"]])],
  imageWatermark: [text("text", "Watermark text", "\u0646\u0635 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0627\u0626\u064A\u0629", "\xA9"), color("color", "Text color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635", "#ffffff"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "36", 8, 160), select("position", "Placement", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions)],
  imageText: [area("text", "Caption", "\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0627\u0644\u0646\u0635\u064A", "", P("Type your caption", "\u0627\u0643\u062A\u0628 \u062A\u0639\u0644\u064A\u0642\u0643")), color("color", "Text color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635", "#ffffff"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "42", 10, 180), select("position", "Placement", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right")],
  imageCaptionBar: [area("text", "Caption", "\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0627\u0644\u0646\u0635\u064A", "", P("Type a caption; separate paragraphs with line breaks", "\u0627\u0643\u062A\u0628 \u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0648\u0627\u0641\u0635\u0644 \u0627\u0644\u0641\u0642\u0631\u0627\u062A \u0628\u0623\u0633\u0637\u0631 \u062C\u062F\u064A\u062F\u0629")), select("position", "Caption bar placement", "\u0645\u0648\u0636\u0639 \u0634\u0631\u064A\u0637 \u0627\u0644\u062A\u0639\u0644\u064A\u0642", [["bottom", "Below the image", "\u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0648\u0631\u0629"], ["top", "Above the image", "\u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629"]], "bottom"), color("textColor", "Text color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635", "#ffffff"), color("background", "Bar color", "\u0644\u0648\u0646 \u0627\u0644\u0634\u0631\u064A\u0637", "#111827"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "42", 8, 180)],
  imageAdjust: [number("amount", "Effect amount", "\u0642\u0648\u0629 \u0627\u0644\u062A\u0623\u062B\u064A\u0631", "1.2", 0, 3, 0.1)],
  imageThreshold: [number("threshold", "Luminance cutoff (0\u2013255)", "\u062D\u062F \u0627\u0644\u0633\u0637\u0648\u0639 (0\u2013255)", "128", 0, 255, 1)],
  imageDuotone: [color("shadow", "Shadow color", "\u0644\u0648\u0646 \u0627\u0644\u0638\u0644\u0627\u0644", "#1d4ed8"), color("highlight", "Highlight color", "\u0644\u0648\u0646 \u0627\u0644\u0625\u0636\u0627\u0621\u0627\u062A", "#fef3c7")],
  imageHue: [number("degrees", "Hue shift (degrees)", "\u0625\u0632\u0627\u062D\u0629 \u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646 (\u062F\u0631\u062C\u0629)", "45", -180, 180, 1)],
  imageVignette: [number("strength", "Vignette strength (%)", "\u0642\u0648\u0629 \u0627\u0644\u062A\u0638\u0644\u064A\u0644 (%)", "55", 0, 100, 1)],
  imagePosterize: [number("levels", "Color levels per channel (2\u201316)", "\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646 \u0644\u0643\u0644 \u0642\u0646\u0627\u0629 (2\u201316)", "5", 2, 16, 1)],
  imageSolarize: [number("threshold", "Solarize threshold (0\u2013255)", "\u062D\u062F \u0627\u0644\u0633\u0648\u0644\u0627\u0631\u064A\u0632 (0\u2013255)", "128", 0, 255, 1)],
  imageEdge: [number("threshold", "Edge visibility threshold (0\u2013255)", "\u062D\u062F \u0638\u0647\u0648\u0631 \u0627\u0644\u062D\u0648\u0627\u0641 (0\u2013255)", "32", 0, 255, 1)],
  imageGrain: [number("strength", "Grain strength (%)", "\u0642\u0648\u0629 \u0627\u0644\u062A\u062D\u0628\u0628 (%)", "35", 0, 100, 1)],
  imageFilter: [select("filter", "Photo filter", "\u0641\u0644\u062A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629", [["noir", "Noir", "\u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F \u0633\u064A\u0646\u0645\u0627\u0626\u064A"], ["warm", "Warm", "\u062F\u0627\u0641\u0626"], ["cool", "Cool", "\u0628\u0627\u0631\u062F"], ["matte", "Matte", "\u0645\u0637\u0641\u064A"], ["vintage", "Vintage", "\u0643\u0644\u0627\u0633\u064A\u0643\u064A"]], "warm")],
  imageGamma: [number("gamma", "Gamma (0.1\u20134)", "\u062C\u0627\u0645\u0627 (0.1\u20134)", "1.2", 0.1, 4, 0.1)],
  imageSketch: [number("threshold", "Sketch line threshold (0\u2013255)", "\u062D\u062F \u062E\u0637\u0648\u0637 \u0627\u0644\u0631\u0633\u0645 (0\u2013255)", "28", 0, 255, 1)],
  imageStitch: [number("gap", "Gap between images (px)", "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u064A\u0646 \u0627\u0644\u0635\u0648\u0631 (\u0628\u0643\u0633\u0644)", "0", 0, 200, 1), color("background", "Canvas background", "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0644\u0648\u062D\u0629", "#ffffff")],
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
  imagePlaceholder: [number("width", "Width (px)", "\u0627\u0644\u0639\u0631\u0636 (\u0628\u0643\u0633\u0644)", "1280", 1, 4096), number("height", "Height (px)", "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 (\u0628\u0643\u0633\u0644)", "720", 1, 4096), select("format", "Output format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["png", "PNG", "PNG"], ["jpg", "JPG", "JPG"], ["webp", "WebP", "WebP"]], "png"), color("background", "Background color", "\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#e2e8f0"), color("textColor", "Caption color", "\u0644\u0648\u0646 \u0627\u0644\u062A\u0639\u0644\u064A\u0642", "#334155"), text("label", "Optional caption", "\u062A\u0639\u0644\u064A\u0642 \u0627\u062E\u062A\u064A\u0627\u0631\u064A", "1280 \xD7 720"), number("fontSize", "Caption font size (px)", "\u062D\u062C\u0645 \u062E\u0637 \u0627\u0644\u062A\u0639\u0644\u064A\u0642 (\u0628\u0643\u0633\u0644)", "48", 8, 256)],
  videoTime: [number("time", "Frame time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0625\u0637\u0627\u0631 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 86400, 0.1)],
  videoContact: [number("frames", "Number of preview frames", "\u0639\u062F\u062F \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629", "6", 2, 20)],
  videoTrim: [number("start", "Start time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 86400, 0.1), number("end", "End time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "5", 0.1, 86400, 0.1)],
  videoCrop: [number("x", "Left crop (%)", "\u0642\u0635 \u0645\u0646 \u0627\u0644\u064A\u0633\u0627\u0631 (%)", "10", 0, 90), number("y", "Top crop (%)", "\u0642\u0635 \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649 (%)", "10", 0, 90), number("width", "Crop width (%)", "\u0639\u0631\u0636 \u0627\u0644\u0642\u0635 (%)", "80", 10, 100), number("height", "Crop height (%)", "\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0642\u0635 (%)", "80", 10, 100)],
  videoPanZoom: [number("startZoom", "Start zoom (%)", "\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (%)", "100", 100, 400, 1), number("startX", "Start horizontal crop position (%)", "\u0645\u0648\u0636\u0639 \u0627\u0644\u0642\u0635 \u0627\u0644\u0623\u0641\u0642\u064A \u0639\u0646\u062F \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (%)", "50", 0, 100, 1), number("startY", "Start vertical crop position (%)", "\u0645\u0648\u0636\u0639 \u0627\u0644\u0642\u0635 \u0627\u0644\u0631\u0623\u0633\u064A \u0639\u0646\u062F \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (%)", "50", 0, 100, 1), number("endZoom", "End zoom (%)", "\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (%)", "150", 100, 400, 1), number("endX", "End horizontal crop position (%)", "\u0645\u0648\u0636\u0639 \u0627\u0644\u0642\u0635 \u0627\u0644\u0623\u0641\u0642\u064A \u0639\u0646\u062F \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (%)", "50", 0, 100, 1), number("endY", "End vertical crop position (%)", "\u0645\u0648\u0636\u0639 \u0627\u0644\u0642\u0635 \u0627\u0644\u0631\u0623\u0633\u064A \u0639\u0646\u062F \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (%)", "50", 0, 100, 1)],
  videoEffect: [number("amount", "Effect amount", "\u0642\u0648\u0629 \u0627\u0644\u062A\u0623\u062B\u064A\u0631", "1.25", 0, 3, 0.1)],
  videoSpeed: [select("speed", "Playback speed", "\u0633\u0631\u0639\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644", [["0.5", "0.5\xD7 slower", "0.5\xD7 \u0623\u0628\u0637\u0623"], ["0.75", "0.75\xD7", "0.75\xD7"], ["1.25", "1.25\xD7", "1.25\xD7"], ["1.5", "1.5\xD7 faster", "1.5\xD7 \u0623\u0633\u0631\u0639"], ["2", "2\xD7 faster", "2\xD7 \u0623\u0633\u0631\u0639"]], "1.5")],
  videoResizeCustom: [number("width", "Output width (px)", "\u0639\u0631\u0636 \u0627\u0644\u0625\u062E\u0631\u0627\u062C (\u0628\u0643\u0633\u0644)", "640", 16, 3840), number("height", "Output height (px)", "\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0625\u062E\u0631\u0627\u062C (\u0628\u0643\u0633\u0644)", "360", 16, 3840), select("fit", "Fit inside frame", "\u0645\u0644\u0627\u0621\u0645\u0629 \u0627\u0644\u0625\u0637\u0627\u0631", [["contain", "Contain with black bars", "\u0627\u062D\u062A\u0648\u0627\u0621 \u0645\u0639 \u0623\u0634\u0631\u0637\u0629 \u0633\u0648\u062F\u0627\u0621"], ["stretch", "Stretch to fill", "\u062A\u0645\u062F\u064A\u062F \u0644\u0645\u0644\u0621 \u0627\u0644\u0625\u0637\u0627\u0631"]], "contain")],
  videoTransform: [number("degrees", "Rotation (0\u2013359\xB0)", "\u0627\u0644\u062A\u062F\u0648\u064A\u0631 (0\u2013359\xB0)", "90", 0, 359), select("flip", "Flip direction", "\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0642\u0644\u0628", [["none", "No flip", "\u0628\u062F\u0648\u0646 \u0642\u0644\u0628"], ["horizontal", "Horizontal", "\u0623\u0641\u0642\u064A"], ["vertical", "Vertical", "\u0639\u0645\u0648\u062F\u064A"], ["both", "Both directions", "\u0627\u0644\u0627\u062A\u062C\u0627\u0647\u0627\u0646"]], "none")],
  videoVolume: [number("percent", "Audio volume (%)", "\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0648\u062A (%)", "100", 0, 200, 5)],
  videoConvert: [select("format", "Output format", "\u0635\u064A\u063A\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["webm", "WebM", "WebM"], ["mp4", "MP4 (if supported)", "MP4 (\u0625\u0630\u0627 \u0643\u0627\u0646 \u0645\u062F\u0639\u0648\u0645\u064B\u0627)"]], "webm")],
  videoWatermark: [text("text", "Watermark text", "\u0646\u0635 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0627\u0626\u064A\u0629", "BMO Tools"), select("position", "Placement", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right"), number("fontSize", "Font size (px)", "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637 (\u0628\u0643\u0633\u0644)", "28", 10, 120)],
  videoImageWatermark: [select("position", "Position", "\u0627\u0644\u0645\u0648\u0636\u0639", positionOptions, "bottom-right"), number("widthPct", "Logo width (% of frame)", "\u0639\u0631\u0636 \u0627\u0644\u0634\u0639\u0627\u0631 (% \u0645\u0646 \u0627\u0644\u0625\u0637\u0627\u0631)", "20", 5, 80, 1), number("opacity", "Opacity (%)", "\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 (%)", "70", 0, 100, 1)],
  videoQuality: [select("quality", "Output quality", "\u062C\u0648\u062F\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["low", "Smaller file", "\u0645\u0644\u0641 \u0623\u0635\u063A\u0631"], ["medium", "Balanced", "\u0645\u062A\u0648\u0627\u0632\u0646\u0629"]], "low")],
  videoSplit: [number("splitAt", "Split time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u062A\u0642\u0633\u064A\u0645 (\u062B\u0648\u0627\u0646\u064D)", "5", 0.1, 86400, 0.1)],
  subtitleShift: [number("shiftMs", "Time shift (milliseconds)", "\u0625\u0632\u0627\u062D\u0629 \u0627\u0644\u062A\u0648\u0642\u064A\u062A (\u0645\u0644\u0644\u064A \u062B\u0627\u0646\u064A\u0629)", "0", -6e5, 6e5, 100), select("fpsRatio", "Frame-rate resync", "\u0645\u0632\u0627\u0645\u0646\u0629 \u0645\u0639\u062F\u0644 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A", [["none", "No FPS change", "\u0628\u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631"], ["23.976-to-25", "23.976 \u2192 25 fps", "\u0645\u0646 23.976 \u0625\u0644\u0649 25 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"], ["25-to-23.976", "25 \u2192 23.976 fps", "\u0645\u0646 25 \u0625\u0644\u0649 23.976 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"], ["24-to-25", "24 \u2192 25 fps", "\u0645\u0646 24 \u0625\u0644\u0649 25 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"], ["25-to-24", "25 \u2192 24 fps", "\u0645\u0646 25 \u0625\u0644\u0649 24 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"], ["30-to-25", "30 \u2192 25 fps", "\u0645\u0646 30 \u0625\u0644\u0649 25 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"], ["25-to-30", "25 \u2192 30 fps", "\u0645\u0646 25 \u0625\u0644\u0649 30 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"], ["24-to-30", "24 \u2192 30 fps", "\u0645\u0646 24 \u0625\u0644\u0649 30 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"], ["30-to-24", "30 \u2192 24 fps", "\u0645\u0646 30 \u0625\u0644\u0649 24 \u0625\u0637\u0627\u0631\u064B\u0627/\u062B"]], "none"), select("repairOverlaps", "Repair overlapping cues", "\u0625\u0635\u0644\u0627\u062D \u062A\u062F\u0627\u062E\u0644 \u0627\u0644\u062A\u0648\u0642\u064A\u062A", [["no", "Keep overlaps", "\u0627\u0644\u0625\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u062A\u062F\u0627\u062E\u0644"], ["yes", "Move cues to remove overlaps", "\u062A\u062D\u0631\u064A\u0643 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0644\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u062A\u062F\u0627\u062E\u0644"]], "no"), select("stripSdh", "Remove standalone SDH captions", "\u0625\u0632\u0627\u0644\u0629 \u0623\u0648\u0635\u0627\u0641 SDH \u0627\u0644\u0645\u0646\u0641\u0635\u0644\u0629", [["no", "Keep all caption lines", "\u0627\u0644\u0625\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0643\u0644 \u0627\u0644\u0633\u0637\u0648\u0631"], ["yes", "Remove bracketed sound captions", "\u0625\u0632\u0627\u0644\u0629 \u0623\u0648\u0635\u0627\u0641 \u0627\u0644\u0623\u0635\u0648\u0627\u062A \u0628\u064A\u0646 \u0623\u0642\u0648\u0627\u0633"]], "no"), number("cpsThreshold", "CPS warning threshold (0 = off)", "\u062D\u062F \u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0623\u062D\u0631\u0641/\u062B\u0627\u0646\u064A\u0629 (0 = \u0625\u064A\u0642\u0627\u0641)", "20", 0, 100, 1)],
  pdfMaxPages: [number("maxPages", "Maximum pages to scan", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0635\u0641\u062D\u0627\u062A", "50", 1, 100), number("rowTolerance", "Row grouping tolerance (PDF points)", "\u0647\u0627\u0645\u0634 \u062A\u062C\u0645\u064A\u0639 \u0627\u0644\u0635\u0641\u0648\u0641 (\u0646\u0642\u0627\u0637 PDF)", "3.5", 0.5, 20, 0.5), number("columnTolerance", "Column grouping tolerance (PDF points)", "\u0647\u0627\u0645\u0634 \u062A\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 (\u0646\u0642\u0627\u0637 PDF)", "14", 2, 50, 1), select("outputMode", "Output layout", "\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", [["single", "One table / \u062C\u062F\u0648\u0644 \u0648\u0627\u062D\u062F", "\u062C\u062F\u0648\u0644 \u0648\u0627\u062D\u062F"], ["per-page", "Separate page outputs / \u0645\u062E\u0631\u062C\u0627\u062A \u0644\u0643\u0644 \u0635\u0641\u062D\u0629", "\u0645\u062E\u0631\u062C\u0627\u062A \u0645\u0646\u0641\u0635\u0644\u0629 \u0644\u0643\u0644 \u0635\u0641\u062D\u0629"]], "single")],
  pdfPptx: [number("maxPages", "Maximum pages", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0635\u0641\u062D\u0627\u062A", "50", 1, 50), number("scale", "Render scale", "\u062F\u0642\u0629 \u0627\u0644\u0639\u0631\u0636", "1.5", 0.5, 2.5, 0.1)],
  jpegQuality: [number("quality", "JPEG quality (0.1\u20131)", "\u062C\u0648\u062F\u0629 JPEG (\u0645\u0646 0.1 \u0625\u0644\u0649 1)", "0.92", 0.1, 1, 0.01)],
  heicPdf: [number("dpi", "PDF resolution (DPI)", "\u062F\u0642\u0629 PDF (DPI)", "300", 72, 600, 1)],
  videoGif: [number("start", "Start time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 86400, 0.1), number("end", "End time (blank = clip end)", "\u0648\u0642\u062A \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0645\u0642\u0637\u0639)", "", 0, 86400, 0.1), number("fps", "Frames per second", "\u0625\u0637\u0627\u0631 \u0641\u064A \u0627\u0644\u062B\u0627\u0646\u064A\u0629", "10", 1, 15, 1), number("resolution", "Maximum width (px)", "\u0623\u0642\u0635\u0649 \u0639\u0631\u0636 (\u0628\u0643\u0633\u0644)", "480", 16, 640, 1)],
  videoFrames: [number("intervalSeconds", "Frame interval (seconds)", "\u0627\u0644\u0641\u0627\u0635\u0644 \u0628\u064A\u0646 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A (\u062B\u0648\u0627\u0646\u064D)", "1", 0.1, 3600, 0.1), number("maxFrames", "Maximum frames", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0625\u0637\u0627\u0631\u0627\u062A", "30", 1, 120)],
  videoSceneCuts: [number("intervalSeconds", "Sampling interval (seconds)", "\u0641\u0627\u0635\u0644 \u0623\u062E\u0630 \u0627\u0644\u0639\u064A\u0646\u0627\u062A (\u062B\u0648\u0627\u0646\u064D)", "0.5", 0.1, 60, 0.1), number("threshold", "Change threshold (0.02\u20131)", "\u0639\u062A\u0628\u0629 \u0627\u0644\u062A\u063A\u064A\u0651\u0631 (0.02\u20131)", "0.22", 0.02, 1, 0.01)],
  audioFade: [number("fadeIn", "Fade-in duration (seconds)", "\u0645\u062F\u0629 \u0627\u0644\u062A\u0644\u0627\u0634\u064A \u0627\u0644\u062A\u062F\u0631\u064A\u062C\u064A \u0644\u0644\u0635\u0648\u062A \u0639\u0646\u062F \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0.5", 0, 60, 0.1), number("fadeOut", "Fade-out duration (seconds)", "\u0645\u062F\u0629 \u0627\u0644\u062A\u0644\u0627\u0634\u064A \u0627\u0644\u062A\u062F\u0631\u064A\u062C\u064A \u0644\u0644\u0635\u0648\u062A \u0639\u0646\u062F \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0.5", 0, 60, 0.1)],
  imageWatermarkBatch: [area("text", "Watermark text", "\u0646\u0635 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0627\u0626\u064A\u0629", "\xA9"), select("position", "Placement", "\u0627\u0644\u0645\u0648\u0636\u0639", [["top-left", "Top left", "\u0623\u0639\u0644\u0649 \u0627\u0644\u064A\u0633\u0627\u0631"], ["top-center", "Top center", "\u0623\u0639\u0644\u0649 \u0627\u0644\u0648\u0633\u0637"], ["top-right", "Top right", "\u0623\u0639\u0644\u0649 \u0627\u0644\u064A\u0645\u064A\u0646"], ["middle-left", "Middle left", "\u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u064A\u0633\u0627\u0631"], ["center", "Center", "\u0627\u0644\u0648\u0633\u0637"], ["middle-right", "Middle right", "\u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u064A\u0645\u064A\u0646"], ["bottom-left", "Bottom left", "\u0623\u0633\u0641\u0644 \u0627\u0644\u064A\u0633\u0627\u0631"], ["bottom-center", "Bottom center", "\u0623\u0633\u0641\u0644 \u0627\u0644\u0648\u0633\u0637"], ["bottom-right", "Bottom right", "\u0623\u0633\u0641\u0644 \u0627\u0644\u064A\u0645\u064A\u0646"]], "bottom-right"), number("opacity", "Opacity (%)", "\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629 (%)", "70", 0, 100, 1), number("relativeSize", "Text size (% of shorter side)", "\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 (% \u0645\u0646 \u0623\u0642\u0635\u0631 \u0636\u0644\u0639)", "6", 1, 25, 1), color("color", "Text color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635", "#ffffff")],
  audioTrim: [number("start", "Start time (seconds)", "\u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0", 0, 3600, 0.1), number("end", "End time (blank = audio end)", "\u0648\u0642\u062A \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0635\u0648\u062A)", "", 0, 3600, 0.1)],
  audioCompressor: [number("threshold", "Threshold (dB)", "\u0627\u0644\u0639\u062A\u0628\u0629 (\u062F\u064A\u0633\u064A\u0628\u0644)", "-24", -100, 0, 1), number("knee", "Knee (dB)", "\u0627\u0644\u0627\u0646\u062D\u0646\u0627\u0621 (\u062F\u064A\u0633\u064A\u0628\u0644)", "30", 0, 40, 1), number("ratio", "Compression ratio", "\u0646\u0633\u0628\u0629 \u0627\u0644\u0636\u063A\u0637", "12", 1, 20, 0.5), number("attack", "Attack (seconds)", "\u0632\u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 (\u062B\u0648\u0627\u0646\u064D)", "0.003", 0, 1, 1e-3), number("release", "Release (seconds)", "\u0632\u0645\u0646 \u0627\u0644\u062A\u062D\u0631\u064A\u0631 (\u062B\u0648\u0627\u0646\u064D)", "0.25", 0, 1, 0.01)],
  audioFilter: [number("lowCut", "Low-cut frequency (Hz)", "\u062A\u0631\u062F\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0646\u062E\u0641\u0636 (\u0647\u0631\u062A\u0632)", "80", 0, 96e3, 1), number("highCut", "High-cut frequency (Hz; blank = automatic)", "\u062A\u0631\u062F\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0631\u062A\u0641\u0639 (\u0647\u0631\u062A\u0632\u061B \u0641\u0627\u0631\u063A = \u062A\u0644\u0642\u0627\u0626\u064A)", "", 0, 96e3, 1)],
  audioPeakNormalize: [number("targetDbFs", "Target peak (dBFS)", "\u0630\u0631\u0648\u0629 \u0627\u0644\u0625\u0634\u0627\u0631\u0629 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629 (dBFS)", "-1", -60, -0.1, 0.1)],
  imageTrimTransparent: [number("alphaThreshold", "Minimum alpha to keep (0\u2013254)", "\u0623\u062F\u0646\u0649 \u0634\u0641\u0627\u0641\u064A\u0629 \u0644\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0627\u0644\u0628\u0643\u0633\u0644 (0\u2013254)", "0", 0, 254, 1)],
  imageColorReplace: [color("targetColor", "Color to replace", "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0627\u0633\u062A\u0628\u062F\u0627\u0644\u0647", "#00ff00"), color("replacementColor", "Replacement color", "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0628\u062F\u064A\u0644", "#ffffff"), number("tolerance", "RGB distance tolerance (0\u2013442)", "\u0647\u0627\u0645\u0634 \u0645\u0633\u0627\u0641\u0629 RGB (0\u2013442)", "35", 0, 442, 1)],
  audioSilenceReport: [number("thresholdDbFs", "Quiet threshold (dBFS)", "\u062D\u062F \u0627\u0644\u0647\u062F\u0648\u0621 (dBFS)", "-40", -100, 0, 1), number("minimumDurationSeconds", "Minimum quiet duration (seconds)", "\u0623\u0642\u0644 \u0645\u062F\u0629 \u0644\u0644\u0645\u0642\u0637\u0639 \u0627\u0644\u0647\u0627\u062F\u0626 (\u062B\u0648\u0627\u0646\u064D)", "0.3", 0.1, 3600, 0.1)],
  byteSize: [number("value", "Value", "\u0627\u0644\u0642\u064A\u0645\u0629", "1", 0, 1e15, 0.01), select("unit", "Input unit", "\u0648\u062D\u062F\u0629 \u0627\u0644\u0625\u062F\u062E\u0627\u0644", [["B", "Bytes (B)", "\u0628\u0627\u064A\u062A (B)"], ["KB", "Kilobytes (KB, decimal)", "\u0643\u064A\u0644\u0648\u0628\u0627\u064A\u062A (KB\u060C \u0639\u0634\u0631\u064A)"], ["MB", "Megabytes (MB, decimal)", "\u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A (MB\u060C \u0639\u0634\u0631\u064A)"], ["GB", "Gigabytes (GB, decimal)", "\u062C\u064A\u062C\u0627\u0628\u0627\u064A\u062A (GB\u060C \u0639\u0634\u0631\u064A)"], ["TB", "Terabytes (TB, decimal)", "\u062A\u064A\u0631\u0627\u0628\u0627\u064A\u062A (TB\u060C \u0639\u0634\u0631\u064A)"], ["KiB", "Kibibytes (KiB, binary)", "\u0643\u064A\u0628\u064A\u0628\u0627\u064A\u062A (KiB\u060C \u062B\u0646\u0627\u0626\u064A)"], ["MiB", "Mebibytes (MiB, binary)", "\u0645\u064A\u0628\u064A\u0628\u0627\u064A\u062A (MiB\u060C \u062B\u0646\u0627\u0626\u064A)"], ["GiB", "Gibibytes (GiB, binary)", "\u062C\u064A\u0628\u064A\u0628\u0627\u064A\u062A (GiB\u060C \u062B\u0646\u0627\u0626\u064A)"], ["TiB", "Tebibytes (TiB, binary)", "\u062A\u064A\u0628\u064A\u0628\u0627\u064A\u062A (TiB\u060C \u062B\u0646\u0627\u0626\u064A)"]], "B")],
  textDiff: [area("leftText", "Original text", "\u0627\u0644\u0646\u0635 \u0627\u0644\u0623\u0635\u0644\u064A"), area("rightText", "Updated text", "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u062F\u0644")],
  ipv4Subnet: [text("cidr", "IPv4 address / CIDR prefix", "\u0639\u0646\u0648\u0627\u0646 IPv4 \u0648\u0628\u0627\u062F\u0626\u0629 CIDR", "192.168.1.10/24", P("Example: 192.168.1.10/24", "\u0645\u062B\u0627\u0644: 192.168.1.10/24"))],
  cssClamp: [text("property", "CSS property", "\u062E\u0627\u0635\u064A\u0629 CSS", "font-size"), number("minRem", "Minimum size (rem)", "\u0623\u0642\u0644 \u062D\u062C\u0645 (rem)", "1", 0, 1e3, 0.1), number("maxRem", "Maximum size (rem)", "\u0623\u0643\u0628\u0631 \u062D\u062C\u0645 (rem)", "2", 0, 1e3, 0.1), number("minViewportPx", "Minimum viewport width (px)", "\u0623\u0642\u0644 \u0639\u0631\u0636 \u0644\u0644\u0634\u0627\u0634\u0629 (\u0628\u0643\u0633\u0644)", "320", 1, 1e5), number("maxViewportPx", "Maximum viewport width (px)", "\u0623\u0643\u0628\u0631 \u0639\u0631\u0636 \u0644\u0644\u0634\u0627\u0634\u0629 (\u0628\u0643\u0633\u0644)", "1440", 2, 1e5)],
  urlParser: [text("url", "HTTP or HTTPS URL", "\u0631\u0627\u0628\u0637 HTTP \u0623\u0648 HTTPS", "https://example.com/path?source=demo#section", P("https://example.com/path?name=value", "https://example.com/path?name=value"))],
  utmBuilder: [text("url", "Destination URL", "\u0631\u0627\u0628\u0637 \u0627\u0644\u0648\u062C\u0647\u0629", "https://example.com/"), text("source", "Campaign source (required)", "\u0645\u0635\u062F\u0631 \u0627\u0644\u062D\u0645\u0644\u0629 (\u0645\u0637\u0644\u0648\u0628)", "newsletter"), text("medium", "Campaign medium (required)", "\u0648\u0633\u064A\u0637 \u0627\u0644\u062D\u0645\u0644\u0629 (\u0645\u0637\u0644\u0648\u0628)", "email"), text("campaign", "Campaign name (required)", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0645\u0644\u0629 (\u0645\u0637\u0644\u0648\u0628)", "spring-sale"), text("content", "Content label (optional)", "\u0648\u0633\u0645 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), text("term", "Term / keyword (optional)", "\u0645\u0635\u0637\u0644\u062D \u0623\u0648 \u0643\u0644\u0645\u0629 \u0645\u0641\u062A\u0627\u062D\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)")],
  contrast: [color("textColor", "Text color", "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635", "#1f2937"), color("backgroundColor", "Background color", "\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", "#ffffff")],
  breakEven: [number("fixedCosts", "Fixed costs", "\u0627\u0644\u062A\u0643\u0627\u0644\u064A\u0641 \u0627\u0644\u062B\u0627\u0628\u062A\u0629", "10000", 0, 1e15, 0.01), number("pricePerUnit", "Sale price per unit", "\u0633\u0639\u0631 \u0628\u064A\u0639 \u0627\u0644\u0648\u062D\u062F\u0629", "100", 0, 1e15, 0.01), number("variableCostPerUnit", "Variable cost per unit", "\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0645\u062A\u063A\u064A\u0631\u0629 \u0644\u0644\u0648\u062D\u062F\u0629", "60", 0, 1e15, 0.01), number("targetUnits", "Target units sold", "\u0639\u062F\u062F \u0627\u0644\u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641 \u0628\u064A\u0639\u0647\u0627", "250", 0, 1e12, 1)],
  cagr: [number("beginningValue", "Beginning value", "\u0627\u0644\u0642\u064A\u0645\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629", "10000", 0, 1e15, 0.01), number("endingValue", "Ending value", "\u0627\u0644\u0642\u064A\u0645\u0629 \u0641\u064A \u0627\u0644\u0646\u0647\u0627\u064A\u0629", "18000", 0, 1e15, 0.01), number("years", "Period (years)", "\u0627\u0644\u0641\u062A\u0631\u0629 (\u0633\u0646\u0648\u0627\u062A)", "5", 0, 1e3, 0.1)],
  electricityCost: [number("watts", "Power per device (watts)", "\u0642\u062F\u0631\u0629 \u0627\u0644\u062C\u0647\u0627\u0632 (\u0648\u0627\u0637)", "1500", 0, 1e6, 1), number("hoursPerDay", "Hours used per day", "\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u064A\u0648\u0645\u064A\u064B\u0627", "4", 0, 24, 0.1), number("days", "Days in period", "\u0639\u062F\u062F \u0623\u064A\u0627\u0645 \u0627\u0644\u0641\u062A\u0631\u0629", "30", 0, 366, 1), number("ratePerKwh", "Electricity price per kWh", "\u0633\u0639\u0631 \u0627\u0644\u0643\u064A\u0644\u0648\u0648\u0627\u0637 \u0633\u0627\u0639\u0629", "0.5", 0, 1e6, 0.01), number("quantity", "Number of devices", "\u0639\u062F\u062F \u0627\u0644\u0623\u062C\u0647\u0632\u0629", "1", 0, 1e5, 1)],
  freelanceRate: [number("annualIncome", "Target annual take-home income", "\u0635\u0627\u0641\u064A \u0627\u0644\u062F\u062E\u0644 \u0627\u0644\u0633\u0646\u0648\u064A \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641", "60000", 0, 1e15, 100), number("annualExpenses", "Annual business expenses", "\u0645\u0635\u0631\u0648\u0641\u0627\u062A \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0633\u0646\u0648\u064A\u0629", "12000", 0, 1e15, 100), number("taxReservePercent", "Tax reserve estimate (%)", "\u062A\u0642\u062F\u064A\u0631 \u0627\u062D\u062A\u064A\u0627\u0637\u064A \u0627\u0644\u0636\u0631\u0627\u0626\u0628 (%)", "20", 0, 99.9, 0.1), number("billableHoursPerWeek", "Billable hours per week", "\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u062F\u0641\u0648\u0639\u0629 \u0623\u0633\u0628\u0648\u0639\u064A\u064B\u0627", "20", 0, 168, 0.5), number("workWeeks", "Working weeks per year", "\u0623\u0633\u0627\u0628\u064A\u0639 \u0627\u0644\u0639\u0645\u0644 \u0633\u0646\u0648\u064A\u064B\u0627", "48", 0, 52, 1)],
  isoWeek: [text("date", "Date (YYYY-MM-DD)", "\u0627\u0644\u062A\u0627\u0631\u064A\u062E (YYYY-MM-DD)", "2025-01-01", P("YYYY-MM-DD", "YYYY-MM-DD"))],
  weightedAverage: [area("items", "Value, weight pairs (one per line)", "\u0623\u0632\u0648\u0627\u062C \u0627\u0644\u0642\u064A\u0645\u0629 \u0648\u0627\u0644\u0648\u0632\u0646 (\u0643\u0644 \u0632\u0648\u062C \u0641\u064A \u0633\u0637\u0631)", "10,1\n20,3", P("10,1\n20,3", "10,1\n20,3"))],
  audioGain: [number("gainDb", "Gain adjustment (dB)", "\u062A\u0639\u062F\u064A\u0644 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0648\u062A (dB)", "0", -40, 20, 0.5)],
  audioSpeedChange: [number("speed", "Playback speed multiplier (0.5\u20132\xD7)", "\u0645\u0639\u0627\u0645\u0644 \u0633\u0631\u0639\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 (0.5\u20132\xD7)", "1.25", 0.5, 2, 0.05)],
  audioSilenceRemove: [number("thresholdDbFs", "Quiet threshold (dBFS)", "\u062D\u062F \u0627\u0644\u0647\u062F\u0648\u0621 (dBFS)", "-40", -100, 0, 1), number("minimumDurationSeconds", "Minimum quiet duration (seconds)", "\u0623\u0642\u0644 \u0645\u062F\u0629 \u0644\u0644\u0635\u0645\u062A (\u062B\u0648\u0627\u0646\u064D)", "0.5", 0.1, 10, 0.1)],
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
  generators: Sparkles,
  "useful-tools": Sparkles
};
var toolIcons = {
  bytesConverter: FileText,
  textDiff: AlignLeft,
  subnetCalculator: Grid2X2,
  cssClamp: SlidersHorizontal,
  urlParser: Info,
  utmBuilder: FileText,
  contrastChecker: Palette,
  browserInfo: Info,
  breakEven: SlidersHorizontal,
  cagr: SlidersHorizontal,
  electricityCost: SlidersHorizontal,
  freelanceRate: FileText,
  weekNumber: FileText,
  weightedAverage: Table2,
  audioInfoStatistics: AudioLines,
  audioWaveform: AudioLines,
  audioVolumeAdjust: AudioLines,
  audioMerge: AudioLines,
  audioReverse: AudioLines,
  audioSpeedChange: AudioLines,
  audioSilenceRemove: AudioLines,
  fileInspector: Info,
  imageColorHistogram: Palette,
  audioFade: AudioLines,
  videoPanZoom: Video,
  docxTablesToCsv: Table2,
  docxTablesToJson: Table2,
  imageTrimTransparent: Crop,
  imageAlphaMask: Palette,
  imageColorReplace: Palette,
  audioToMono: AudioLines,
  audioSplitStereo: AudioLines,
  audioSilenceReport: AudioLines,
  pdfMerge: FileText,
  pdfToText: AlignLeft,
  pdfRenderPng: FileImage,
  pdfRenderJpg: FileImage,
  pdfRenderWebp: FileImage,
  pdfImagesToPdf: FileImage,
  pdfExtractImages: FileImage,
  pdfExtractAttachments: FileText,
  imageWebpOptimizer: FileImage,
  imageDimensions: Info,
  pdfSplit: Scissors,
  pdfExtract: Scissors,
  pdfDelete: Scissors,
  pdfReorder: ListOrdered,
  pdfDuplicate: Copy,
  pdfReverse: ListOrdered,
  pdfExtractOdd: Scissors,
  pdfExtractEven: Scissors,
  pdfRotate: RotateCw,
  pdfPageNumbers: TextCursorInput,
  pdfBates: ListOrdered,
  pdfInterleaveScans: Columns2,
  pdfNUp: Grid2X2,
  pdfSign: FileSignature,
  pdfBooklet: BookOpen,
  pdfToLongImage: FileImage,
  pdfWatermark: Stamp,
  pdfImageWatermark: FileImage,
  pdfHeaderFooter: BookOpen,
  pdfBlankPages: FileText,
  pdfCrop: Crop,
  pdfWordCounter: AlignLeft,
  pdfTextSearch: AlignLeft,
  pdfEditMetadata: SlidersHorizontal,
  pdfCleanMetadata: ShieldCheck,
  pdfFillForm: CheckCircle2,
  pdfFlattenForm: CheckCircle2,
  pdfPageReport: Info,
  pdfCompare: AlignLeft,
  pdfResave: FileText,
  pdfRasterCompress: FileImage,
  pdfTargetSizeCompress: FileImage,
  pdfProtect: ShieldCheck,
  pdfUnlock: KeyRound,
  docxToText: AlignLeft,
  docxToHtml: FileText,
  docxToMarkdown: FileText,
  docxToPdf: FileText,
  docxToJson: FileText,
  docxWordCount: AlignLeft,
  pdfToDocx: FileText,
  textToDocx: FileText,
  markdownToDocx: FileText,
  htmlToDocx: FileText,
  textToPdf: FileText,
  markdownToPdf: FileText,
  htmlToPdf: FileText,
  csvToDocxTable: Table2,
  xlsxToCsv: Table2,
  xlsxToJson: Table2,
  xlsxToHtml: Table2,
  xlsxToMarkdown: Table2,
  xlsxToTsv: Table2,
  xlsxToJsonl: Table2,
  xlsxToSql: Table2,
  xlsxAllSheetsToCsv: Columns2,
  xlsxDeduplicateRows: Copy,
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
  csvToJsonl: Table2,
  jsonToCsv: Table2,
  jsonlToCsv: Table2,
  csvToSql: Table2,
  csvTranspose: RotateCw,
  csvToHtml: FileText,
  delimitedToMarkdown: FileText,
  markdownTableToCsv: Table2,
  markdownTableToTsv: Table2,
  csvToXml: FileText,
  xmlToCsv: Table2,
  csvClean: WandSparkles,
  csvFilterSort: SlidersHorizontal,
  imageToPng: FileImage,
  imageToJpg: FileImage,
  imageToWebp: FileImage,
  jpgToPng: FileImage,
  pngToJpg: FileImage,
  jpgToWebp: FileImage,
  pngToWebp: FileImage,
  webpToJpg: FileImage,
  webpToPng: FileImage,
  avifToJpg: FileImage,
  avifToPng: FileImage,
  bmpToPng: FileImage,
  gifToPng: FileImage,
  imageToIco: FileImage,
  imageCrop: Crop,
  imageRotate: RotateCw,
  imageBatchRotate: RotateCw,
  imageFlip: FlipHorizontal,
  imageBatchFlip: FlipHorizontal,
  imageBatchRotateFree: RotateCw,
  imageBatchFilter: Palette,
  imageBatchPadding: Maximize2,
  imageBatchRounded: Crop,
  imageBatchFillBackground: Palette,
  imageBatchBrightness: SlidersHorizontal,
  imageBatchContrast: SlidersHorizontal,
  imageBatchSaturation: Palette,
  imageBatchHue: Palette,
  imageBatchBlur: Brush,
  imageBatchPixelate: Grid2X2,
  imageBatchTrimTransparent: Crop,
  imageBatchRemoveMetadata: ShieldCheck,
  imageBatchAlphaMask: Palette,
  imageBatchColorReplace: Palette,
  imageBatchChromaKey: WandSparkles,
  imageBatchSharpen: Brush,
  imageBatchThreshold: SlidersHorizontal,
  imageBatchDuotone: Palette,
  imageBatchPosterize: SlidersHorizontal,
  imageBatchGamma: SlidersHorizontal,
  imageBatchSolarize: Sparkles,
  imageBatchEmboss: Grid2X2,
  imageBatchEdge: Maximize2,
  imageBatchGrain: Film,
  imageBatchPhotoFilter: WandSparkles,
  imageBatchSketch: Brush,
  imageBatchVignette: Palette,
  imageWatermark: Stamp,
  imageBatchWatermark: Stamp,
  imageText: TextCursorInput,
  imageCaptionBar: TextCursorInput,
  imageCircleCrop: Crop,
  imageBatchCrop: Crop,
  imageCompare: Columns2,
  imagePalette: Palette,
  imageRedact: Brush,
  imageGrayscale: Palette,
  imageSepia: Palette,
  imageInvert: Palette,
  imageBrightness: SlidersHorizontal,
  imageContrast: SlidersHorizontal,
  imageThreshold: SlidersHorizontal,
  imageDuotone: Palette,
  imageHue: Palette,
  imageVignette: Palette,
  imagePosterize: SlidersHorizontal,
  imageSolarize: Sparkles,
  imageEmboss: Grid2X2,
  imageEdge: Brush,
  imageGrain: Film,
  imageFilter: WandSparkles,
  imageGamma: SlidersHorizontal,
  imageSketch: Brush,
  imageStitchVertical: Columns2,
  imageStitchHorizontal: Columns2,
  imageRemoveMetadata: ShieldCheck,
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
  imageDuplicates: Copy,
  imageGridSplit: Scissors,
  imagePadding: Maximize2,
  imageTile: Grid2X2,
  imageBatchResize: Maximize2,
  imageMeme: TextCursorInput,
  imagePlaceholder: FileImage,
  imageMetadataViewer: Info,
  imagePassportGrid: Grid2X2,
  imageAscii: FileText,
  imageSpriteSheet: Grid2X2,
  imageSocialPack: FileImage,
  imageToBase64: FileText,
  imageHalftone: Grid2X2,
  imageUpscale: WandSparkles,
  imagesToGif: Film,
  webcamRecorder: Video,
  screenRecorder: MonitorUp,
  videoMetadata: Info,
  videoThumbnail: Play,
  videoExtractFrames: Film,
  videoContact: Film,
  videoSceneCuts: Film,
  subtitleShiftResync: FileText,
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
  videoImageWatermark: FileImage,
  videoPortrait: Video,
  videoSquare: Video,
  videoConvert: Film,
  videoCompress: SlidersHorizontal,
  videoMerge: Columns2,
  videoSplit: Scissors,
  videoResizeCustom: Maximize2,
  videoTransform: RotateCw,
  videoVolume: AudioLines,
  pdfToExcel: Table2,
  bankStatementToCsv: Table2,
  pdfToPptx: FileText,
  heicToJpg: FileImage,
  heicToPdf: FileImage,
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
  htmlToMarkdown: FileText,
  htmlToText: FileText,
  markdownToHtml: FileText,
  pdfToMarkdown: FileText,
  rtfToDocx: FileText,
  rtfToHtml: FileText,
  rtfToText: FileText,
  txtToHtml: FileText,
  sqlFormatter: Table2,
  qrGenerator: Grid2X2,
  barcodeGenerator: Grid2X2,
  invoiceGenerator: FileText,
  resumeGenerator: FileText,
  speechToText: AudioLines,
  epubToText: FileText,
  textToEpub: BookOpen,
  audioPeakNormalize: AudioLines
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

// client/src/lib/json-sort-keys.ts
function sortJsonKeys(source) {
  if (source.length > 25e4) throw new Error("JSON may not exceed 250,000 characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 JSON \u200F250000 \u0645\u062D\u0631\u0641");
  try {
    JSON.parse(source);
  } catch {
    throw new Error("Invalid JSON / JSON \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  }
  let pos = 0, nodes = 0;
  const skip = () => {
    while (pos < source.length && /[\t\n\r ]/.test(source[pos])) pos++;
  };
  const readString = () => {
    const start = pos++;
    while (pos < source.length) {
      if (source[pos] === "\\") {
        pos += 2;
        continue;
      }
      if (source[pos++] === '"') break;
    }
    return source.slice(start, pos);
  };
  const parse = (depth) => {
    if (depth > 256) throw new Error("JSON nesting may not exceed 256 levels / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0639\u0645\u0642 JSON \u200F256 \u0645\u0633\u062A\u0648\u0649");
    if (++nodes > 5e4) throw new Error("JSON may not exceed 50,000 values / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 JSON \u200F50000 \u0642\u064A\u0645\u0629");
    skip();
    if (source[pos] === '"') return { kind: "scalar", raw: readString() };
    if (source[pos] === "[") {
      pos++;
      skip();
      const items = [];
      if (source[pos] !== "]") {
        while (true) {
          items.push(parse(depth + 1));
          skip();
          if (source[pos] !== ",") break;
          pos++;
        }
      }
      pos++;
      return { kind: "array", items };
    }
    if (source[pos] === "{") {
      pos++;
      skip();
      const entries = [], seen = /* @__PURE__ */ new Set();
      if (source[pos] !== "}") {
        while (true) {
          skip();
          const rawKey = readString(), key = JSON.parse(rawKey);
          if (seen.has(key)) throw new Error("Duplicate object keys are not supported / \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0643\u0627\u0626\u0646 \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629");
          seen.add(key);
          skip();
          pos++;
          entries.push({ key, rawKey, value: parse(depth + 1) });
          skip();
          if (source[pos] !== ",") break;
          pos++;
        }
      }
      pos++;
      entries.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
      return { kind: "object", entries };
    }
    const start = pos;
    while (pos < source.length && !/[\t\n\r ,\]}]/.test(source[pos])) pos++;
    return { kind: "scalar", raw: source.slice(start, pos) };
  };
  const root = parse(0), parts = [];
  let outputLength = 0;
  const emit = (part) => {
    outputLength += part.length;
    if (outputLength > 5e6) throw new Error("Formatted output exceeds 5,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0646\u0627\u062A\u062C \u0627\u0644\u0645\u0646\u0633\u0642 5000000 \u0645\u062D\u0631\u0641");
    parts.push(part);
  };
  const render = (node, depth) => {
    if (node.kind === "scalar") {
      emit(node.raw);
      return;
    }
    const items = node.kind === "array" ? node.items : node.entries;
    const open = node.kind === "array" ? "[" : "{", close = node.kind === "array" ? "]" : "}";
    emit(open);
    if (items.length) {
      for (let i = 0; i < items.length; i++) {
        emit(`${i ? "," : ""}
${"  ".repeat(depth + 1)}`);
        if (node.kind === "array") render(node.items[i], depth + 1);
        else {
          const entry = node.entries[i];
          emit(`${entry.rawKey}: `);
          render(entry.value, depth + 1);
        }
      }
      emit(`
${"  ".repeat(depth)}`);
    }
    emit(close);
  };
  render(root, 0);
  return parts.join("");
}

// client/src/lib/csv-delimiter-converter.ts
var delimiterCharacters = {
  comma: ",",
  semicolon: ";",
  tab: "	",
  pipe: "|"
};
var CSV_DELIMITER_OPTIONS = [
  { value: "comma", en: "Comma (,)", ar: "\u0641\u0627\u0635\u0644\u0629 (,)" },
  { value: "semicolon", en: "Semicolon (;)", ar: "\u0641\u0627\u0635\u0644\u0629 \u0645\u0646\u0642\u0648\u0637\u0629 (;)" },
  { value: "tab", en: "Tab", ar: "\u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u0648\u064A\u0628" },
  { value: "pipe", en: "Pipe (|)", ar: "\u062E\u0637 \u0639\u0645\u0648\u062F\u064A (|)" }
];
var MAX_CHARACTERS = 1e6;
var MAX_ROWS = 2e4;
var MAX_COLUMNS = 200;
function fail(message) {
  throw new Error(`${message} / ${message === "CSV input is malformed" ? "\u0625\u062F\u062E\u0627\u0644 CSV \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" : "\u0627\u0644\u0645\u062F\u062E\u0644 \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627"}`);
}
function delimiterCharacter(delimiter) {
  const character = delimiterCharacters[delimiter];
  if (!Object.prototype.hasOwnProperty.call(delimiterCharacters, delimiter) || typeof character !== "string") throw new Error("Choose a supported delimiter / \u0627\u062E\u062A\u0631 \u0641\u0627\u0635\u0644\u064B\u0627 \u0645\u062F\u0639\u0648\u0645\u064B\u0627");
  return character;
}
function parseCsvDelimiter(input, delimiter) {
  if (typeof input !== "string") throw new Error("CSV input must be text / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 CSV \u0646\u0635\u064B\u0627");
  if (input.length > MAX_CHARACTERS) fail("CSV input is too large");
  const separator = delimiterCharacter(delimiter);
  const text3 = input.replace(/^\uFEFF/, "");
  if (text3.length === 0) return [];
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  let afterClosingQuote = false;
  const addCell = () => {
    row.push(cell);
    if (row.length > MAX_COLUMNS) fail("CSV input is too large");
    cell = "";
  };
  const addRecord = () => {
    addCell();
    rows.push(row);
    if (rows.length > MAX_ROWS) fail("CSV input is too large");
    row = [];
  };
  for (let index = 0; index < text3.length; index += 1) {
    const character = text3[index];
    if (inQuotes) {
      if (character === '"') {
        if (text3[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          inQuotes = false;
          afterClosingQuote = true;
        }
      } else {
        cell += character;
      }
      continue;
    }
    if (afterClosingQuote) {
      if (character === separator) {
        addCell();
        afterClosingQuote = false;
      } else if (character === "\r" || character === "\n") {
        if (character === "\r" && text3[index + 1] === "\n") index += 1;
        addRecord();
        afterClosingQuote = false;
      } else {
        throw new Error("CSV input is malformed / \u0625\u062F\u062E\u0627\u0644 CSV \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
      }
      continue;
    }
    if (character === '"') {
      if (cell.length !== 0) throw new Error("CSV input is malformed / \u0625\u062F\u062E\u0627\u0644 CSV \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
      inQuotes = true;
    } else if (character === separator) {
      addCell();
    } else if (character === "\r" || character === "\n") {
      if (character === "\r" && text3[index + 1] === "\n") index += 1;
      addRecord();
    } else {
      cell += character;
    }
  }
  if (inQuotes) throw new Error("CSV input is malformed / \u0625\u062F\u062E\u0627\u0644 CSV \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  if (afterClosingQuote || row.length > 0 || cell.length > 0) addRecord();
  return rows;
}
function stringifyCsvDelimiter(rows, delimiter) {
  const separator = delimiterCharacter(delimiter);
  if (rows.length > MAX_ROWS || rows.some((row) => row.length > MAX_COLUMNS)) fail("CSV input is too large");
  return rows.map((row) => row.map((value) => {
    if (typeof value !== "string") throw new Error("CSV cells must be text / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u062E\u0644\u0627\u064A\u0627 CSV \u0646\u0635\u064A\u0629");
    return value.includes('"') || value.includes(separator) || value.includes("\r") || value.includes("\n") ? `"${value.replaceAll('"', '""')}"` : value;
  }).join(separator)).join("\r\n") + (rows.length ? "\r\n" : "");
}
function convertCsvDelimiter(input, source, target) {
  if (source === target) throw new Error("Source and output delimiters must differ / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062E\u062A\u0644\u0641 \u0641\u0627\u0635\u0644\u0627 \u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0627\u0644\u0625\u062E\u0631\u0627\u062C");
  return stringifyCsvDelimiter(parseCsvDelimiter(input, source), target);
}
var csvDelimiterLimits = { maxCharacters: MAX_CHARACTERS, maxRows: MAX_ROWS, maxColumns: MAX_COLUMNS };

// client/src/lib/csv-transpose.ts
var transposeError = (en, ar) => {
  throw new Error(`${en} / ${ar}`);
};
function transposeCsvRows(rows) {
  if (rows.length === 0) return [];
  const width = rows[0].length;
  if (width === 0) transposeError("CSV rows must contain at least one cell", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0635\u0641\u0648\u0641 CSV \u0639\u0644\u0649 \u062E\u0627\u0646\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");
  if (rows.some((row) => row.length !== width)) {
    transposeError("CSV rows must be rectangular; uneven rows are rejected", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0635\u0641\u0648\u0641 CSV \u0645\u0633\u062A\u0637\u064A\u0644\u0629\u061B \u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0635\u0641\u0648\u0641 \u063A\u064A\u0631 \u0627\u0644\u0645\u062A\u0633\u0627\u0648\u064A\u0629");
  }
  if (rows.length > csvDelimiterLimits.maxColumns || width > csvDelimiterLimits.maxColumns) {
    transposeError("The transposed dimensions exceed the supported limits", "\u062A\u062A\u062C\u0627\u0648\u0632 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0646\u0627\u062A\u062C \u0628\u0639\u062F \u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629");
  }
  return Array.from({ length: width }, (_, column) => rows.map((row) => row[column]));
}
function transposeCsvDelimiter(input, delimiter) {
  const rows = parseCsvDelimiter(input, delimiter);
  if (rows.length === 0) return "";
  const transposed = transposeCsvRows(rows);
  const output = stringifyCsvDelimiter(transposed, delimiter);
  if (output.length > csvDelimiterLimits.maxCharacters) {
    transposeError("The transposed CSV output is too large", "\u0646\u0627\u062A\u062C CSV \u0628\u0639\u062F \u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627");
  }
  return output;
}
var csvTransposeLimits = {
  maxCharacters: csvDelimiterLimits.maxCharacters,
  maxInputRows: csvDelimiterLimits.maxColumns,
  maxInputColumns: csvDelimiterLimits.maxColumns,
  maxOutputRows: csvDelimiterLimits.maxColumns,
  maxOutputColumns: csvDelimiterLimits.maxColumns
};

// client/src/lib/csv-to-sql-insert.ts
var csvToSqlInsertLimits = {
  maxInputCharacters: 1e6,
  maxOutputCharacters: 1e7,
  maxRows: 19999,
  maxColumns: 200,
  maxTableNameCharacters: 256
};
function error(message) {
  throw new Error(message);
}
function rejectNul(value, label) {
  if (value.includes("\0")) error(`${label} must not contain NUL characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062D\u062A\u0648\u064A ${label} \u0639\u0644\u0649 \u0645\u062D\u0627\u0631\u0641 NUL`);
}
function quoteIdentifier(identifier, label) {
  if (identifier.length === 0) error(`${label} must not be empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0643\u0648\u0646 ${label} \u0641\u0627\u0631\u063A\u064B\u0627`);
  if (identifier.length > csvToSqlInsertLimits.maxTableNameCharacters) {
    error(`${label} exceeds the maximum length of ${csvToSqlInsertLimits.maxTableNameCharacters} characters / \u064A\u062A\u062C\u0627\u0648\u0632 ${label} \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0627\u0644\u0628\u0627\u0644\u063A ${csvToSqlInsertLimits.maxTableNameCharacters} \u0645\u062D\u0631\u0641\u064B\u0627`);
  }
  rejectNul(identifier, label);
  return `"${identifier.replaceAll('"', '""')}"`;
}
function quoteText(value) {
  rejectNul(value, "CSV values / \u0642\u064A\u0645 CSV");
  return `'${value.replaceAll("'", "''")}'`;
}
function sqliteAsciiNoCaseKey(value) {
  let key = "";
  for (const character of value) {
    const code = character.charCodeAt(0);
    key += code >= 65 && code <= 90 ? String.fromCharCode(code + 32) : character;
  }
  return key;
}
function convertCsvToSqlInsert({ input, delimiter, tableName }) {
  if (typeof input !== "string") error("CSV input must be text / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 CSV \u0646\u0635\u064B\u0627");
  if (input.length > csvToSqlInsertLimits.maxInputCharacters) {
    error(`CSV input exceeds the maximum of ${csvToSqlInsertLimits.maxInputCharacters} characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 CSV \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0627\u0644\u0628\u0627\u0644\u063A ${csvToSqlInsertLimits.maxInputCharacters} \u0645\u062D\u0631\u0641`);
  }
  if (typeof tableName !== "string") error("Table name must be text / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0627\u0633\u0645 \u0627\u0644\u062C\u062F\u0648\u0644 \u0646\u0635\u064B\u0627");
  const quotedTable = quoteIdentifier(tableName, "Table name / \u0627\u0633\u0645 \u0627\u0644\u062C\u062F\u0648\u0644");
  const rows = parseCsvDelimiter(input, delimiter);
  if (rows.length === 0) return "";
  if (rows.length > csvToSqlInsertLimits.maxRows + 1) {
    error(`CSV has more than ${csvToSqlInsertLimits.maxRows} data rows / \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0623\u0643\u062B\u0631 \u0645\u0646 ${csvToSqlInsertLimits.maxRows} \u0635\u0641 \u0628\u064A\u0627\u0646\u0627\u062A`);
  }
  const headers = rows[0];
  if (headers.length === 0 || headers.length > csvToSqlInsertLimits.maxColumns) {
    error(`CSV must contain between 1 and ${csvToSqlInsertLimits.maxColumns} columns / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0639\u062F\u062F \u0623\u0639\u0645\u062F\u0629 \u0628\u064A\u0646 1 \u0648${csvToSqlInsertLimits.maxColumns}`);
  }
  const quotedHeaders = headers.map((header, index) => {
    if (header.length === 0) error(`Column ${index + 1} name must not be empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0643\u0648\u0646 \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u0648\u062F ${index + 1} \u0641\u0627\u0631\u063A\u064B\u0627`);
    return quoteIdentifier(header, `Column ${index + 1} name / \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u0648\u062F ${index + 1}`);
  });
  const uniqueHeaders = new Set(headers.map(sqliteAsciiNoCaseKey));
  if (uniqueHeaders.size !== headers.length) error("Column names must be unique under SQLite ASCII case-insensitive comparison / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0641\u0631\u064A\u062F\u0629 \u0648\u0641\u0642 \u0645\u0642\u0627\u0631\u0646\u0629 SQLite \u063A\u064A\u0631 \u0627\u0644\u062D\u0633\u0627\u0633\u0629 \u0644\u062D\u0627\u0644\u0629 \u0623\u062D\u0631\u0641 ASCII");
  if (rows.length === 1) return "";
  const expectedColumns = headers.length;
  let output = "";
  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    if (row.length !== expectedColumns) {
      error(`CSV row ${rowIndex + 1} is not rectangular: expected ${expectedColumns} columns, got ${row.length} / \u0635\u0641 CSV ${rowIndex + 1} \u063A\u064A\u0631 \u0645\u0633\u062A\u0637\u064A\u0644: \u0627\u0644\u0645\u062A\u0648\u0642\u0639 ${expectedColumns} \u0623\u0639\u0645\u062F\u0629\u060C \u0648\u0627\u0644\u0645\u0648\u062C\u0648\u062F ${row.length}`);
    }
    const statement = `INSERT INTO ${quotedTable} (${quotedHeaders.join(", ")}) VALUES (${row.map(quoteText).join(", ")});`;
    const separatorLength = output.length === 0 ? 0 : 1;
    if (output.length + separatorLength + statement.length > csvToSqlInsertLimits.maxOutputCharacters) {
      error(`SQL output exceeds the maximum of ${csvToSqlInsertLimits.maxOutputCharacters} characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0646\u0627\u062A\u062C SQL \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0627\u0644\u0628\u0627\u0644\u063A ${csvToSqlInsertLimits.maxOutputCharacters} \u0645\u062D\u0631\u0641`);
    }
    output += `${output.length === 0 ? "" : "\n"}${statement}`;
  }
  return output;
}

// client/src/lib/csv-formatter.ts
var csvFormatterLimits = {
  maxInputCharacters: 1e6,
  maxOutputCharacters: 1e6,
  maxRecords: 2e4,
  maxColumns: 200
};
var CSV_FORMULA_WARNING = "Formula-like values are preserved unchanged; spreadsheets may interpret them when opening the CSV.";
function fail2(message, arabic) {
  throw new Error(`${message} / ${arabic}`);
}
function validateOptions(options) {
  const lineEnding = options.lineEnding ?? "crlf";
  if (lineEnding !== "crlf" && lineEnding !== "lf") {
    fail2("lineEnding must be either crlf or lf", "\u064A\u062C\u0628 \u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0633\u0637\u0631 CRLF \u0623\u0648 LF");
  }
  if (options.trimCells !== void 0 && typeof options.trimCells !== "boolean") {
    fail2("trimCells must be boolean", "\u064A\u062C\u0628 \u062A\u062D\u062F\u064A\u062F \u062E\u064A\u0627\u0631 \u062A\u0642\u0644\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627");
  }
  if (options.trailingNewline !== void 0 && typeof options.trailingNewline !== "boolean") {
    fail2("trailingNewline must be boolean", "\u064A\u062C\u0628 \u062A\u062D\u062F\u064A\u062F \u062E\u064A\u0627\u0631 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0623\u062E\u064A\u0631\u0629");
  }
  return {
    lineEnding,
    trimCells: options.trimCells ?? false,
    trailingNewline: options.trailingNewline ?? true
  };
}
function quoteCell(value, separator) {
  return value.includes('"') || value.includes(separator) || value.includes("\r") || value.includes("\n") ? `"${value.replaceAll('"', '""')}"` : value;
}
function formatCsv(input, delimiter, options = {}) {
  if (typeof input !== "string") fail2("CSV input must be text", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 CSV \u0646\u0635\u064B\u0627");
  if (input.length > csvFormatterLimits.maxInputCharacters) {
    fail2("CSV input exceeds 1,000,000 characters", "\u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  const settings = validateOptions(options);
  const separator = delimiterCharacter(delimiter);
  const rows = parseCsvDelimiter(input, delimiter);
  if (rows.length > csvFormatterLimits.maxRecords || rows.some((row) => row.length > csvFormatterLimits.maxColumns)) {
    fail2("CSV exceeds 20,000 records or 200 columns", "\u064A\u062A\u062C\u0627\u0648\u0632 CSV \u062D\u062F 20000 \u0633\u062C\u0644 \u0623\u0648 200 \u0639\u0645\u0648\u062F");
  }
  const records = rows.map((row) => row.map((cell) => {
    const value = settings.trimCells ? cell.trim() : cell;
    return quoteCell(value, separator);
  }).join(separator));
  if (!settings.trailingNewline && records.length && records[records.length - 1] === "") {
    records[records.length - 1] = '""';
  }
  const terminator = settings.lineEnding === "crlf" ? "\r\n" : "\n";
  const output = records.join(terminator) + (settings.trailingNewline && records.length > 0 ? terminator : "");
  if (output.length > csvFormatterLimits.maxOutputCharacters) {
    fail2("CSV output exceeds 1,000,000 characters", "\u064A\u062A\u062C\u0627\u0648\u0632 \u0646\u0627\u062A\u062C CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  return output;
}

// client/src/lib/csv-mock-generator.ts
var csvMockGeneratorLimits = {
  maxSchemaCharacters: 2e4,
  maxColumns: 100,
  minCount: 1,
  maxCount: 5e3,
  minSeed: 0,
  maxSeed: 4294967295,
  maxOutputCharacters: 1e6
};
var supportedTypes = /* @__PURE__ */ new Set([
  "text",
  "integer",
  "decimal",
  "boolean",
  "date",
  "email",
  "uuid"
]);
function invalidSchema(message) {
  throw new Error(`Invalid CSV mock schema: ${message} / \u0645\u062E\u0637\u0637 CSV \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u061B \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0633\u0645:\u0646\u0648\u0639 \u0644\u0643\u0644 \u0633\u0637\u0631 \u0648\u0623\u0633\u0645\u0627\u0621 \u0623\u0639\u0645\u062F\u0629 \u0641\u0631\u064A\u062F\u0629 \u0648\u0623\u0646\u0648\u0627\u0639\u064B\u0627 \u0645\u062F\u0639\u0648\u0645\u0629`);
}
function parseCsvMockSchema(schema) {
  if (typeof schema !== "string") invalidSchema("schema must be text");
  if (schema.length === 0 || schema.trim().length === 0) invalidSchema("schema must not be empty");
  if (schema.length > csvMockGeneratorLimits.maxSchemaCharacters) invalidSchema("schema is too large");
  if (schema.includes("\0")) invalidSchema("NUL is not allowed");
  const columns = [];
  const names = /* @__PURE__ */ new Set();
  const lines = schema.split(/\r\n|\n|\r/u);
  if (lines.at(-1) === "") lines.pop();
  for (const rawLine of lines) {
    const separator = rawLine.lastIndexOf(":");
    if (separator < 0) invalidSchema("each line must be name:type");
    const name = rawLine.slice(0, separator);
    const type = rawLine.slice(separator + 1).trim();
    if (name.trim().length === 0) invalidSchema("column names must not be empty");
    if (type.length === 0 || !supportedTypes.has(type)) {
      invalidSchema(`unknown type: ${type || "(empty)"}`);
    }
    if (names.has(name)) invalidSchema(`duplicate column name: ${name}`);
    names.add(name);
    columns.push({ name, type });
    if (columns.length > csvMockGeneratorLimits.maxColumns) invalidSchema("too many columns");
  }
  if (columns.length === 0) invalidSchema("schema must contain a column");
  return columns;
}
var XorShift32 = class {
  constructor(seed) {
    this.state = seed >>> 0 || 1831565813;
  }
  nextUint32() {
    let value = this.state;
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    this.state = value >>> 0;
    return this.state;
  }
  nextInt(maxExclusive) {
    return Math.floor(this.nextUint32() / 4294967296 * maxExclusive);
  }
};
var textAlphabet = "sampleABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
var textWords = ["sample", "mock", "demo", "fixture", "value"];
var startDate = Date.UTC(2020, 0, 1);
var dateSpanDays = 365 * 11;
function randomText(random, row) {
  const word = textWords[random.nextInt(textWords.length)];
  const suffixLength = 4 + random.nextInt(8);
  let suffix = "";
  for (let index = 0; index < suffixLength; index += 1) suffix += textAlphabet[random.nextInt(textAlphabet.length)];
  return `${word}-${row + 1}-${suffix}`;
}
function randomUuid(random) {
  const parts = [8, 4, 4, 4, 12].map((length) => {
    let part = "";
    for (let index = 0; index < length; index += 1) part += random.nextUint32().toString(16).padStart(8, "0")[0];
    return part;
  });
  parts[2] = `4${parts[2].slice(1)}`;
  parts[3] = `${["8", "9", "a", "b"][random.nextInt(4)]}${parts[3].slice(1)}`;
  return parts.join("-");
}
function valueFor(type, random, row) {
  switch (type) {
    case "text":
      return randomText(random, row);
    case "integer":
      return String(random.nextInt(1000001));
    case "decimal":
      return (random.nextInt(1e6) / 100).toFixed(2);
    case "boolean":
      return random.nextInt(2) === 1 ? "true" : "false";
    case "date":
      return new Date(startDate + random.nextInt(dateSpanDays) * 864e5).toISOString().slice(0, 10);
    case "email":
      return `user${row + 1}-${random.nextInt(1e6)}@example.invalid`;
    case "uuid":
      return randomUuid(random);
  }
}
function validateNumber(value, name, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${name} must be an integer from ${min} to ${max} / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 ${name === "count" ? "\u0639\u062F\u062F \u0627\u0644\u0635\u0641\u0648\u0641" : "\u0627\u0644\u0628\u0630\u0631\u0629"} \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u0646 ${min} \u0625\u0644\u0649 ${max}`);
  }
}
function generateCsvMock(schema, count, seed) {
  const columns = parseCsvMockSchema(schema);
  validateNumber(count, "count", csvMockGeneratorLimits.minCount, csvMockGeneratorLimits.maxCount);
  validateNumber(seed, "seed", csvMockGeneratorLimits.minSeed, csvMockGeneratorLimits.maxSeed);
  const random = new XorShift32(seed);
  let output = stringifyCsvDelimiter([columns.map((column) => column.name)], "comma");
  if (output.length > csvMockGeneratorLimits.maxOutputCharacters) throw new Error("generated CSV is too large / \u0646\u0627\u062A\u062C CSV \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627");
  for (let row = 0; row < count; row += 1) {
    const values = columns.map((column) => valueFor(column.type, random, row));
    const encoded = stringifyCsvDelimiter([values], "comma");
    if (output.length + encoded.length > csvMockGeneratorLimits.maxOutputCharacters) {
      throw new Error("generated CSV is too large / \u0646\u0627\u062A\u062C CSV \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627");
    }
    output += encoded;
  }
  return output;
}

// client/src/lib/csv-missing-values.ts
var csvMissingValueLimits = {
  maxInputCharacters: 1e6,
  maxTokenLength: 100,
  maxTokens: 100,
  maxSamplesPerColumn: 10
};
function error2(en, ar) {
  throw new Error(`${en} / ${ar}`);
}
function validateTokens(tokens) {
  if (tokens === void 0) return [];
  if (!Array.isArray(tokens)) error2("Missing tokens must be an array", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0631\u0645\u0648\u0632 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0627\u0642\u0635\u0629 \u0645\u0635\u0641\u0648\u0641\u0629");
  if (tokens.length > csvMissingValueLimits.maxTokens) {
    error2("Too many missing tokens", "\u0639\u062F\u062F \u0631\u0645\u0648\u0632 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0627\u0642\u0635\u0629 \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062F \u0627\u0644\u0645\u0633\u0645\u0648\u062D");
  }
  const seen = /* @__PURE__ */ new Set();
  return tokens.map((token) => {
    if (typeof token !== "string") error2("Missing tokens must be text", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0631\u0645\u0648\u0632 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0627\u0642\u0635\u0629 \u0646\u0635\u0648\u0635\u064B\u0627");
    if (token.length > csvMissingValueLimits.maxTokenLength) {
      error2("A missing token is too long", "\u0623\u062D\u062F \u0631\u0645\u0648\u0632 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0627\u0642\u0635\u0629 \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0637\u0648\u0644 \u0627\u0644\u0645\u0633\u0645\u0648\u062D");
    }
    if (seen.has(token)) error2("Missing tokens must be unique", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0631\u0645\u0648\u0632 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0627\u0642\u0635\u0629 \u0641\u0631\u064A\u062F\u0629");
    seen.add(token);
    return token;
  });
}
function isMissing(value, tokens) {
  const trimmed = value.trim();
  return trimmed.length === 0 || tokens.has(trimmed);
}
function analyzeCsvMissingValues(input, delimiter, options = {}) {
  if (typeof input !== "string") error2("CSV input must be text", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 CSV \u0646\u0635\u064B\u0627");
  if (input.length > csvMissingValueLimits.maxInputCharacters) {
    error2("CSV input is too large", "\u0625\u062F\u062E\u0627\u0644 CSV \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062C\u0645 \u0627\u0644\u0645\u0633\u0645\u0648\u062D");
  }
  const tokens = new Set(validateTokens(options.missingTokens));
  const rows = parseCsvDelimiter(input, delimiter);
  if (rows.length === 0) error2("CSV input must contain a header row", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A \u0625\u062F\u062E\u0627\u0644 CSV \u0639\u0644\u0649 \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646");
  const header = rows[0];
  const names = /* @__PURE__ */ new Set();
  header.forEach((name) => {
    if (name.trim().length === 0) error2("Column names must not be empty", "\u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0641\u0627\u0631\u063A\u0629");
    if (names.has(name)) error2("Column names must be unique", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0641\u0631\u064A\u062F\u0629");
    names.add(name);
  });
  const width = header.length;
  for (let index = 1; index < rows.length; index += 1) {
    if (rows[index].length !== width) {
      error2("CSV rows must have the same number of columns", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0635\u0641\u0648\u0641 CSV \u0639\u0644\u0649 \u0627\u0644\u0639\u062F\u062F \u0646\u0641\u0633\u0647 \u0645\u0646 \u0627\u0644\u0623\u0639\u0645\u062F\u0629");
    }
  }
  const dataRowCount = rows.length - 1;
  const results = header.map((name, columnIndex) => {
    let count = 0;
    const samples = [];
    for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
      const value = rows[rowIndex][columnIndex];
      if (isMissing(value, tokens)) {
        count += 1;
        if (samples.length < csvMissingValueLimits.maxSamplesPerColumn) {
          samples.push({ rowNumber: rowIndex + 1, value });
        }
      }
    }
    const percentage = dataRowCount === 0 ? 0 : count / dataRowCount * 100;
    return {
      name,
      count,
      percentage,
      missingCount: count,
      missingPercentage: percentage,
      samples,
      missingSamples: samples
    };
  });
  return {
    columns: results,
    columnResults: results,
    dataRowCount,
    totalDataRows: dataRowCount,
    totalRows: rows.length,
    totalMissingCount: results.reduce((sum, column) => sum + column.count, 0),
    headerOnly: dataRowCount === 0,
    percentageBasis: "data rows"
  };
}

// client/src/lib/csv-merge-columns.ts
var csvMergeColumnsLimits = Object.freeze({
  maxInputCharacters: 1e6,
  maxOutputCharacters: 1e6,
  maxDataRecords: 2e4,
  maxColumns: 200,
  maxSeparatorCharacters: 100
});
var delimiterNames = {
  ",": ",",
  ";": ";",
  "	": "	",
  "|": "|",
  comma: ",",
  semicolon: ";",
  tab: "	",
  pipe: "|"
};
function fail3(message) {
  throw new Error(message);
}
function resolveDelimiter(value) {
  const delimiter = delimiterNames[value];
  if (!Object.prototype.hasOwnProperty.call(delimiterNames, value) || typeof delimiter !== "string") return fail3("Unsupported delimiter; use comma, semicolon, tab, or pipe / \u0627\u0644\u0641\u0627\u0635\u0644 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u061B \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0623\u0648 \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0627\u0644\u0645\u0646\u0642\u0648\u0637\u0629 \u0623\u0648 \u0627\u0644\u062C\u062F\u0648\u0644\u0629 \u0623\u0648 \u0627\u0644\u062E\u0637 \u0627\u0644\u0639\u0645\u0648\u062F\u064A");
  return delimiter;
}
function parseCsv(source, delimiter) {
  source = source.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  let afterQuote = false;
  const pushRow = () => {
    row.push(cell);
    rows.push(row);
    row = [];
    cell = "";
    afterQuote = false;
  };
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (quoted) {
      if (character === '"') {
        if (source[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          quoted = false;
          afterQuote = true;
        }
      } else {
        cell += character;
      }
      continue;
    }
    if (afterQuote) {
      if (character === delimiter) {
        row.push(cell);
        cell = "";
        afterQuote = false;
      } else if (character === "\r" || character === "\n") {
        if (character === "\r" && source[index + 1] === "\n") index += 1;
        pushRow();
      } else {
        fail3("Unexpected characters after a quoted CSV field / \u0645\u062D\u0627\u0631\u0641 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639\u0629 \u0628\u0639\u062F \u062E\u0627\u0646\u0629 CSV \u0645\u0642\u062A\u0628\u0633\u0629");
      }
      continue;
    }
    if (character === '"') {
      if (cell !== "") fail3("Unexpected quote in CSV field / \u0627\u0642\u062A\u0628\u0627\u0633 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639 \u062F\u0627\u062E\u0644 \u062D\u0642\u0644 CSV");
      quoted = true;
    } else if (character === delimiter) {
      row.push(cell);
      cell = "";
    } else if (character === "\r" || character === "\n") {
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      pushRow();
    } else {
      cell += character;
    }
  }
  if (quoted) fail3("Unclosed quoted CSV field / \u062E\u0627\u0646\u0629 CSV \u0645\u0642\u062A\u0628\u0633\u0629 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629");
  if (afterQuote || cell !== "" || row.length > 0 || rows.length === 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}
function quoteCsvCell(value, delimiter) {
  return value.includes('"') || value.includes("\r") || value.includes("\n") || value.includes(delimiter) ? `"${value.replace(/"/g, '""')}"` : value;
}
function stringifyCsv(rows, delimiter) {
  const records = rows.map((row) => row.map((value) => quoteCsvCell(value, delimiter)).join(delimiter));
  if (records.length && records[records.length - 1] === "") records[records.length - 1] = '""';
  return records.join("\r\n");
}
function mergeCsvColumns(input, options) {
  if (input.length > csvMergeColumnsLimits.maxInputCharacters) {
    fail3("CSV input exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  const delimiter = resolveDelimiter(options.delimiter);
  if (options.firstColumn === options.secondColumn) {
    fail3("The two columns must be different / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0627\u0644\u0639\u0645\u0648\u062F\u0627\u0646 \u0645\u062E\u062A\u0644\u0641\u064A\u0646");
  }
  if (options.newColumn.trim().length === 0) {
    fail3("The new column name must not be empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0643\u0648\u0646 \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u062C\u062F\u064A\u062F \u0641\u0627\u0631\u063A\u064B\u0627");
  }
  if (options.separator.length > csvMergeColumnsLimits.maxSeparatorCharacters) {
    fail3("The separator may contain at most 100 characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0641\u0627\u0635\u0644 100 \u0645\u062D\u0631\u0641");
  }
  const rows = parseCsv(input, delimiter);
  const headers = rows[0];
  if (headers.length === 0 || headers.some((header) => header.trim().length === 0)) {
    fail3("CSV headers must be non-empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u0641\u0627\u0631\u063A\u0629");
  }
  if (headers.length > csvMergeColumnsLimits.maxColumns) {
    fail3("CSV may contain at most 200 columns / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0623\u0639\u0645\u062F\u0629 CSV \u0647\u0648 200");
  }
  const seen = /* @__PURE__ */ new Set();
  for (const header of headers) {
    if (seen.has(header)) fail3(`Duplicate CSV header ${JSON.stringify(header)} / \u0639\u0646\u0648\u0627\u0646 CSV \u0645\u0643\u0631\u0631 ${JSON.stringify(header)}`);
    seen.add(header);
  }
  if (rows.length - 1 > csvMergeColumnsLimits.maxDataRecords) {
    fail3("CSV may contain at most 20,000 data records / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0633\u062C\u0644\u0627\u062A CSV \u0647\u0648 20000");
  }
  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    if (rows[rowIndex].length !== headers.length) {
      fail3(`Non-rectangular CSV row ${rowIndex + 1}: expected ${headers.length} cells / \u0635\u0641 CSV \u063A\u064A\u0631 \u0645\u0633\u062A\u0637\u064A\u0644 ${rowIndex + 1}: \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u062A\u0648\u0642\u0639 ${headers.length} \u062E\u0627\u0646\u0627\u062A`);
    }
  }
  const firstIndex = headers.indexOf(options.firstColumn);
  const secondIndex = headers.indexOf(options.secondColumn);
  if (firstIndex < 0 || secondIndex < 0) {
    fail3("Requested CSV column was not found / \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A CSV");
  }
  if (seen.has(options.newColumn)) {
    fail3("The new column name conflicts with an existing header / \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u062C\u062F\u064A\u062F \u064A\u062A\u0639\u0627\u0631\u0636 \u0645\u0639 \u0639\u0646\u0648\u0627\u0646 \u0645\u0648\u062C\u0648\u062F");
  }
  const outputHeaders = headers.slice();
  outputHeaders[firstIndex] = options.newColumn;
  outputHeaders.splice(secondIndex, 1);
  const output = [outputHeaders];
  for (const row of rows.slice(1)) {
    const merged = row[firstIndex] + options.separator + row[secondIndex];
    const outputRow = row.slice();
    outputRow[firstIndex] = merged;
    outputRow.splice(secondIndex, 1);
    output.push(outputRow);
  }
  const result = stringifyCsv(output, delimiter);
  if (result.length > csvMergeColumnsLimits.maxOutputCharacters) {
    fail3("CSV output exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062E\u0631\u0627\u062C CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  return result;
}

// client/src/lib/csv-cleaner.ts
var csvCleanerLimits = Object.freeze({
  maxInputCharacters: 1e6,
  maxOutputCharacters: 1e6,
  maxDataRows: 2e4,
  maxColumns: 200
});
var delimiters = {
  ",": ",",
  ";": ";",
  "	": "	",
  "|": "|",
  comma: ",",
  semicolon: ";",
  tab: "	",
  pipe: "|"
};
function fail4(message) {
  throw new Error(message);
}
function resolveDelimiter2(value) {
  const name = String(value ?? ",");
  const delimiter = delimiters[name];
  if (!Object.prototype.hasOwnProperty.call(delimiters, name) || typeof delimiter !== "string") {
    return fail4("Unsupported delimiter; use comma, semicolon, tab, or pipe / \u0627\u0644\u0641\u0627\u0635\u0644 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u061B \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0623\u0648 \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0627\u0644\u0645\u0646\u0642\u0648\u0637\u0629 \u0623\u0648 \u0627\u0644\u062C\u062F\u0648\u0644\u0629 \u0623\u0648 \u0627\u0644\u062E\u0637 \u0627\u0644\u0639\u0645\u0648\u062F\u064A");
  }
  return delimiter;
}
function parseStrictCsv(input, delimiter) {
  const text3 = input.replace(/^\uFEFF/, "");
  if (text3.length === 0) return [];
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  let closedQuote = false;
  const endRow = () => {
    row.push(cell);
    rows.push(row);
    row = [];
    cell = "";
    closedQuote = false;
  };
  for (let index = 0; index < text3.length; index += 1) {
    const character = text3[index];
    if (quoted) {
      if (character === '"') {
        if (text3[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          quoted = false;
          closedQuote = true;
        }
      } else cell += character;
      continue;
    }
    if (closedQuote) {
      if (character === delimiter) {
        row.push(cell);
        cell = "";
        closedQuote = false;
      } else if (character === "\r" || character === "\n") {
        if (character === "\r" && text3[index + 1] === "\n") index += 1;
        endRow();
      } else fail4("Unexpected characters after a quoted CSV field / \u0645\u062D\u0627\u0631\u0641 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639\u0629 \u0628\u0639\u062F \u062E\u0627\u0646\u0629 CSV \u0645\u0642\u062A\u0628\u0633\u0629");
      continue;
    }
    if (character === '"') {
      if (cell.length !== 0) fail4("Unexpected quote in CSV field / \u0627\u0642\u062A\u0628\u0627\u0633 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639 \u062F\u0627\u062E\u0644 \u062D\u0642\u0644 CSV");
      quoted = true;
    } else if (character === delimiter) {
      row.push(cell);
      cell = "";
    } else if (character === "\r" || character === "\n") {
      if (character === "\r" && text3[index + 1] === "\n") index += 1;
      endRow();
    } else cell += character;
  }
  if (quoted) fail4("Unclosed quoted CSV field / \u062E\u0627\u0646\u0629 CSV \u0645\u0642\u062A\u0628\u0633\u0629 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629");
  if (closedQuote || cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}
function quoteCell2(value, delimiter) {
  return value.includes('"') || value.includes("\r") || value.includes("\n") || value.includes(delimiter) ? `"${value.replace(/"/g, '""')}"` : value;
}
function stringify(rows, delimiter) {
  const records = rows.map((row) => row.map((cell) => quoteCell2(cell, delimiter)).join(delimiter));
  if (records.length && records[records.length - 1] === "") records[records.length - 1] = '""';
  return records.join("\r\n");
}
function cleanCsv(input, options = {}) {
  if (typeof input !== "string") fail4("CSV input must be text / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 CSV \u0646\u0635\u064B\u0627");
  if (input.length > csvCleanerLimits.maxInputCharacters) fail4("CSV input exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  for (const key of ["trimCells", "removeBlankRows", "removeDuplicateRows"]) {
    if (options[key] !== void 0 && typeof options[key] !== "boolean") fail4(`${key} must be boolean / \u064A\u062C\u0628 \u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0639\u0645 \u0623\u0648 \u0644\u0627`);
  }
  const delimiter = resolveDelimiter2(options.delimiter);
  const trimCells = options.trimCells ?? true;
  const removeBlankRows = options.removeBlankRows ?? true;
  const removeDuplicateRows = options.removeDuplicateRows ?? true;
  const parsed = parseStrictCsv(input, delimiter);
  if (parsed.length === 0 || parsed[0].length === 0) fail4("CSV must include a header row / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646");
  const columns = parsed[0].length;
  if (columns > csvCleanerLimits.maxColumns) fail4("CSV may contain at most 200 columns / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0623\u0639\u0645\u062F\u0629 CSV \u0647\u0648 200");
  for (let index = 0; index < parsed.length; index += 1) {
    if (parsed[index].length !== columns) fail4(`Non-rectangular CSV row ${index + 1}: expected ${columns} cells / \u0635\u0641 CSV \u063A\u064A\u0631 \u0645\u0633\u062A\u0637\u064A\u0644 ${index + 1}: \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u062A\u0648\u0642\u0639 ${columns} \u062E\u0627\u0646\u0627\u062A`);
  }
  if (parsed.length - 1 > csvCleanerLimits.maxDataRows) fail4("CSV may contain at most 20,000 data rows / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0635\u0641\u0648\u0641 \u0628\u064A\u0627\u0646\u0627\u062A CSV \u0647\u0648 20000");
  const transform = (row) => trimCells ? row.map((cell) => cell.trim()) : row.slice();
  const header = transform(parsed[0]);
  const output = [header];
  let removedBlankRows = 0;
  let removedDuplicateRows = 0;
  const seen = /* @__PURE__ */ new Set();
  let changedCells = header.reduce((count, cell, index) => count + (cell !== parsed[0][index] ? 1 : 0), 0);
  let changedRows = changedCells > 0 ? 1 : 0;
  for (let index = 1; index < parsed.length; index += 1) {
    const original = parsed[index];
    const row = transform(original);
    const rowChanged = row.some((cell, cellIndex) => cell !== original[cellIndex]);
    if (rowChanged) {
      changedRows += 1;
      changedCells += row.filter((cell, cellIndex) => cell !== original[cellIndex]).length;
    }
    if (removeBlankRows && row.every((cell) => cell === "")) {
      removedBlankRows += 1;
      continue;
    }
    const key = JSON.stringify(row);
    if (removeDuplicateRows && seen.has(key)) {
      removedDuplicateRows += 1;
      continue;
    }
    seen.add(key);
    output.push(row);
  }
  const csv = stringify(output, delimiter);
  if (csv.length > csvCleanerLimits.maxOutputCharacters) fail4("CSV output exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062E\u0631\u0627\u062C CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  const removedRows = removedBlankRows + removedDuplicateRows;
  return {
    csv,
    rows: output,
    delimiter,
    removedBlankRows,
    removedDuplicateRows,
    removedRows,
    changedCells,
    changedRows,
    dataRowsBefore: parsed.length - 1,
    dataRowsAfter: output.length - 1,
    changed: removedRows > 0 || changedCells > 0
  };
}

// client/src/lib/csv-group-summary.ts
var csvGroupSummaryLimits = Object.freeze({
  maxInputCharacters: 1e6,
  maxOutputCharacters: 1e6,
  maxDataRows: 2e4,
  maxColumns: 200,
  maxGroups: 2e4
});
function fail5(message) {
  throw new Error(message);
}
function finiteNumber(value, rowNumber, column) {
  if (value.trim() === "") {
    return fail5(`CSV row ${rowNumber} has a blank value in ${JSON.stringify(column)} / \u064A\u062D\u062A\u0648\u064A \u0635\u0641 CSV ${rowNumber} \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u0641\u0627\u0631\u063A\u0629 \u0641\u064A ${JSON.stringify(column)}`);
  }
  const raw2 = value.trim();
  const match = raw2.match(/^[+-]?(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:e[+-]?\d+)?$/i);
  if (!match) return fail5(`CSV row ${rowNumber} has an invalid decimal number in ${JSON.stringify(column)} / \u064A\u062D\u062A\u0648\u064A \u0635\u0641 CSV ${rowNumber} \u0639\u0644\u0649 \u0631\u0642\u0645 \u0639\u0634\u0631\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0641\u064A ${JSON.stringify(column)}`);
  const digits = `${match[1] ?? ""}${match[2] ?? ""}${match[3] ?? ""}`;
  const significantDigits = digits.replace(/^0+/, "").replace(/0+$/, "").length;
  const number2 = Number(raw2);
  if (!Number.isFinite(number2) || number2 === 0 && /[1-9]/.test(digits) || Number.isInteger(number2) && !Number.isSafeInteger(number2) || significantDigits > 15) {
    return fail5(`CSV row ${rowNumber} exceeds the supported numeric range or 15 significant digits in ${JSON.stringify(column)} / \u064A\u062A\u062C\u0627\u0648\u0632 \u0631\u0642\u0645 \u0635\u0641 CSV ${rowNumber} \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062F\u0639\u0648\u0645 \u0623\u0648 15 \u0631\u0642\u0645\u064B\u0627 \u0645\u0647\u0645\u064B\u0627 \u0641\u064A ${JSON.stringify(column)}`);
  }
  return number2;
}
function summarizeCsvGroups(input, options) {
  if (typeof input !== "string") fail5("CSV input must be text / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 CSV \u0646\u0635\u064B\u0627");
  if (input.length > csvGroupSummaryLimits.maxInputCharacters) {
    fail5("CSV input exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  const groupColumn = typeof options.groupColumn === "string" ? options.groupColumn : "";
  const valueColumn = typeof options.valueColumn === "string" ? options.valueColumn : "";
  if (!groupColumn.trim() || !valueColumn.trim()) {
    fail5("Group and value columns are required / \u064A\u062C\u0628 \u062A\u062D\u062F\u064A\u062F \u0639\u0645\u0648\u062F \u0627\u0644\u062A\u062C\u0645\u064A\u0639 \u0648\u0639\u0645\u0648\u062F \u0627\u0644\u0642\u064A\u0645\u0629");
  }
  if (groupColumn === valueColumn) {
    fail5("Group and value columns must differ / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062E\u062A\u0644\u0641 \u0639\u0645\u0648\u062F \u0627\u0644\u062A\u062C\u0645\u064A\u0639 \u0639\u0646 \u0639\u0645\u0648\u062F \u0627\u0644\u0642\u064A\u0645\u0629");
  }
  let rows;
  try {
    rows = parseCsvDelimiter(input, options.delimiter);
  } catch {
    fail5("Malformed CSV input / \u0625\u062F\u062E\u0627\u0644 CSV \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  }
  if (!rows.length) fail5("CSV must include a header row / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646");
  const headers = rows[0];
  if (headers.length === 0 || headers.length > csvGroupSummaryLimits.maxColumns) {
    fail5("CSV must contain between 1 and 200 columns / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0639\u062F\u062F \u0623\u0639\u0645\u062F\u0629 \u0628\u064A\u0646 1 \u0648200");
  }
  const seenHeaders = /* @__PURE__ */ new Set();
  for (const header of headers) {
    if (!header.trim() || seenHeaders.has(header)) {
      fail5("CSV headers must be non-empty and unique / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629 \u0648\u0641\u0631\u064A\u062F\u0629");
    }
    seenHeaders.add(header);
  }
  const groupIndex = headers.indexOf(groupColumn);
  const valueIndex = headers.indexOf(valueColumn);
  if (groupIndex < 0 || valueIndex < 0) {
    fail5("Requested CSV column was not found / \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A CSV");
  }
  if (rows.length - 1 > csvGroupSummaryLimits.maxDataRows) {
    fail5("CSV may contain at most 20,000 data rows / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0635\u0641\u0648\u0641 \u0628\u064A\u0627\u0646\u0627\u062A CSV \u0647\u0648 20000");
  }
  const aggregates = /* @__PURE__ */ new Map();
  for (let index = 1; index < rows.length; index += 1) {
    const row = rows[index];
    if (row.length !== headers.length) {
      fail5(`Non-rectangular CSV row ${index + 1} / \u0635\u0641 CSV \u063A\u064A\u0631 \u0645\u0633\u062A\u0637\u064A\u0644 ${index + 1}`);
    }
    const group = row[groupIndex];
    const value = finiteNumber(row[valueIndex], index + 1, valueColumn);
    const current = aggregates.get(group);
    if (current) {
      current.count += 1;
      current.sum += value;
      if (!Number.isFinite(current.sum) || Number.isInteger(current.sum) && !Number.isSafeInteger(current.sum)) {
        fail5("Group sum exceeds the supported numeric range / \u064A\u062A\u062C\u0627\u0648\u0632 \u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u062F\u0639\u0648\u0645");
      }
      current.average = current.sum / current.count;
      current.min = Math.min(current.min, value);
      current.max = Math.max(current.max, value);
    } else {
      if (aggregates.size >= csvGroupSummaryLimits.maxGroups) {
        fail5("CSV contains more than 20,000 groups / \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0623\u0643\u062B\u0631 \u0645\u0646 20000 \u0645\u062C\u0645\u0648\u0639\u0629");
      }
      aggregates.set(group, { group, count: 1, sum: value, average: value, min: value, max: value });
    }
  }
  const groups = [...aggregates.values()];
  const outputRows = [
    ["group", "count", "sum", "average", "min", "max"],
    ...groups.map((item) => [item.group, String(item.count), String(item.sum), String(item.average), String(item.min), String(item.max)])
  ];
  const csv = stringifyCsvDelimiter(outputRows, options.delimiter);
  if (csv.length > csvGroupSummaryLimits.maxOutputCharacters) {
    fail5("CSV output exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062E\u0631\u0627\u062C CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  return { csv, groups, dataRows: rows.length - 1 };
}

// client/src/lib/csv-split-column.ts
var csvSplitColumnLimits = Object.freeze({
  maxInputCharacters: 1e6,
  maxRows: 2e4,
  maxColumns: 200
});
function fail6(message) {
  throw new Error(message);
}
function validateHeaderNames(names) {
  if (!Array.isArray(names) || names.length !== 2 || names.some((name) => typeof name !== "string" || name.trim().length === 0)) {
    fail6("Output column names must be exactly two non-empty names / \u064A\u062C\u0628 \u062A\u062D\u062F\u064A\u062F \u0627\u0633\u0645\u064A \u0639\u0645\u0648\u062F \u0625\u062E\u0631\u0627\u062C \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u064A\u0646 \u062A\u0645\u0627\u0645\u064B\u0627");
  }
  if (names[0] === names[1]) {
    fail6("Output column names must be unique / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0623\u0633\u0645\u0627\u0621 \u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C \u0641\u0631\u064A\u062F\u0629");
  }
}
function splitCsvColumn(input, options) {
  if (typeof input !== "string") fail6("CSV input must be text / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 CSV \u0646\u0635\u064A\u064B\u0627");
  if (input.length > csvSplitColumnLimits.maxInputCharacters) {
    fail6("CSV input exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  if (typeof options?.columnName !== "string" || options.columnName.length === 0) {
    fail6("The column name must not be empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0643\u0648\u0646 \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u0648\u062F \u0641\u0627\u0631\u063A\u064B\u0627");
  }
  if (typeof options?.separator !== "string" || options.separator.length === 0) {
    fail6("The split separator must be non-empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0643\u0648\u0646 \u0641\u0627\u0635\u0644 \u0627\u0644\u062A\u0642\u0633\u064A\u0645 \u0641\u0627\u0631\u063A\u064B\u0627");
  }
  validateHeaderNames(options.outputColumnNames);
  delimiterCharacter(options.delimiter);
  const rows = parseCsvDelimiter(input, options.delimiter);
  if (rows.length === 0) fail6("CSV must contain a header row / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646");
  if (rows.length > csvSplitColumnLimits.maxRows) {
    fail6("CSV may contain at most 20,000 rows / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0633\u062C\u0644\u0627\u062A CSV \u0647\u0648 20000");
  }
  const headers = rows[0];
  if (headers.length === 0 || headers.length > csvSplitColumnLimits.maxColumns) {
    fail6("CSV may contain at most 200 columns / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0623\u0639\u0645\u062F\u0629 CSV \u0647\u0648 200");
  }
  if (headers.some((header) => header.trim().length === 0)) {
    fail6("CSV headers must be non-empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u0641\u0627\u0631\u063A\u0629");
  }
  const seen = /* @__PURE__ */ new Set();
  for (const header of headers) {
    if (seen.has(header)) fail6(`Duplicate CSV header ${JSON.stringify(header)} / \u0639\u0646\u0648\u0627\u0646 CSV \u0645\u0643\u0631\u0631 ${JSON.stringify(header)}`);
    seen.add(header);
  }
  const columnIndex = headers.indexOf(options.columnName);
  if (columnIndex < 0) fail6("Requested CSV column was not found / \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A CSV");
  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    if (rows[rowIndex].length !== headers.length) {
      fail6(`Non-rectangular CSV row ${rowIndex + 1} / \u0635\u0641 CSV \u063A\u064A\u0631 \u0645\u0633\u062A\u0637\u064A\u0644 ${rowIndex + 1}`);
    }
  }
  const [leftName, rightName] = options.outputColumnNames;
  if (seen.has(leftName) || seen.has(rightName)) {
    fail6("Output column names conflict with existing headers / \u0623\u0633\u0645\u0627\u0621 \u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C \u062A\u062A\u0639\u0627\u0631\u0636 \u0645\u0639 \u0639\u0646\u0627\u0648\u064A\u0646 \u0645\u0648\u062C\u0648\u062F\u0629");
  }
  const outputHeaders = headers.slice();
  outputHeaders.splice(columnIndex, 1, leftName, rightName);
  const outputRows = [outputHeaders];
  for (const row of rows.slice(1)) {
    const parts = row[columnIndex].split(options.separator);
    if (parts.length !== 2) {
      fail6(`Selected cell must contain exactly two parts / \u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0627\u0644\u062E\u0644\u064A\u0629 \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u0639\u0644\u0649 \u062C\u0632\u0623\u064A\u0646 \u062A\u0645\u0627\u0645\u064B\u0627`);
    }
    const outputRow = row.slice();
    outputRow.splice(columnIndex, 1, parts[0], parts[1]);
    outputRows.push(outputRow);
  }
  const output = stringifyCsvDelimiter(outputRows, options.delimiter);
  if (output.length > csvSplitColumnLimits.maxInputCharacters) {
    fail6("CSV output exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062E\u0631\u0627\u062C CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  }
  return output;
}

// client/src/lib/json-minifier.ts
var jsonMinifierLimits = {
  maxInputCharacters: 25e4,
  maxDepth: 256,
  maxValues: 5e4
};
function error3(code, detail) {
  const messages = {
    input: "Input must be a string and must not be empty / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0646\u0635\u064B\u0627 \u0648\u063A\u064A\u0631 \u0641\u0627\u0631\u063A",
    syntax: `Invalid JSON${detail ? `: ${detail}` : ""} / JSON \u063A\u064A\u0631 \u0635\u0627\u0644\u062D${detail ? `: ${detail}` : ""}`,
    depth: `JSON nesting may not exceed ${jsonMinifierLimits.maxDepth} levels / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0639\u0645\u0642 JSON ${jsonMinifierLimits.maxDepth} \u0645\u0633\u062A\u0648\u0649`,
    values: `JSON may not exceed ${jsonMinifierLimits.maxValues} values / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 JSON ${jsonMinifierLimits.maxValues} \u0642\u064A\u0645\u0629`,
    output: "Minified output exceeds the input character limit / \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0646\u0627\u062A\u062C \u0627\u0644\u0645\u0635\u063A\u0651\u0631 \u062D\u062F \u0645\u062D\u0627\u0631\u0641 \u0627\u0644\u0625\u062F\u062E\u0627\u0644"
  };
  return new Error(messages[code]);
}
function isWhitespace(character) {
  return character === " " || character === "	" || character === "\n" || character === "\r";
}
function minifyJson(source) {
  if (typeof source !== "string" || source.length === 0) throw error3("input");
  if (source.length > jsonMinifierLimits.maxInputCharacters) {
    throw new Error(`JSON may not exceed ${jsonMinifierLimits.maxInputCharacters.toLocaleString("en-US")} characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 JSON ${jsonMinifierLimits.maxInputCharacters} \u0645\u062D\u0631\u0641`);
  }
  let position = 0;
  let values = 0;
  const fail13 = (detail) => {
    throw error3("syntax", detail);
  };
  const skip = () => {
    while (position < source.length && isWhitespace(source[position])) position++;
  };
  const countValue = (depth) => {
    if (depth > jsonMinifierLimits.maxDepth) throw error3("depth");
    values++;
    if (values > jsonMinifierLimits.maxValues) throw error3("values");
  };
  const readString = () => {
    const start = position++;
    while (position < source.length) {
      const character = source[position++];
      if (character === '"') {
        try {
          JSON.parse(source.slice(start, position));
        } catch {
          fail13("invalid string escape / \u062A\u0633\u0644\u0633\u0644 \u0647\u0631\u0648\u0628 \u0646\u0635\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
        }
        return;
      }
      if (character === "\\") {
        if (position >= source.length) fail13("unterminated string / \u0646\u0635 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642");
        const escaped2 = source[position++];
        if (escaped2 === "u") {
          if (!/^[0-9a-fA-F]{4}$/.test(source.slice(position, position + 4))) {
            fail13("invalid Unicode escape / \u0647\u0631\u0648\u0628 Unicode \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
          }
          position += 4;
        } else if (!'"\\/bfnrt'.includes(escaped2)) {
          fail13("invalid escape / \u062A\u0633\u0644\u0633\u0644 \u0647\u0631\u0648\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
        }
      } else if (character < " ") {
        fail13("unescaped control character / \u0645\u062D\u0631\u0641 \u062A\u062D\u0643\u0645 \u063A\u064A\u0631 \u0645\u0647\u0631\u0648\u0628");
      }
    }
    fail13("unterminated string / \u0646\u0635 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642");
  };
  const readNumber = () => {
    const match = source.slice(position).match(/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/);
    if (!match) fail13("invalid number / \u0631\u0642\u0645 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
    position += match[0].length;
  };
  const parseValue = (depth) => {
    skip();
    countValue(depth);
    const character = source[position];
    if (character === '"') {
      readString();
      return;
    }
    if (character === "{") {
      position++;
      skip();
      if (source[position] === "}") {
        position++;
        return;
      }
      while (true) {
        skip();
        if (source[position] !== '"') fail13("object keys must be strings / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0643\u0627\u0626\u0646 \u0646\u0635\u0648\u0635\u064B\u0627");
        readString();
        skip();
        if (source[position++] !== ":") fail13("expected colon / \u0627\u0644\u0646\u0642\u0637\u062A\u0627\u0646 \u0645\u0637\u0644\u0648\u0628\u062A\u0627\u0646");
        parseValue(depth + 1);
        skip();
        if (source[position] === "}") {
          position++;
          return;
        }
        if (source[position++] !== ",") fail13("expected comma / \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0645\u0637\u0644\u0648\u0628\u0629");
      }
    }
    if (character === "[") {
      position++;
      skip();
      if (source[position] === "]") {
        position++;
        return;
      }
      while (true) {
        parseValue(depth + 1);
        skip();
        if (source[position] === "]") {
          position++;
          return;
        }
        if (source[position++] !== ",") fail13("expected comma / \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0645\u0637\u0644\u0648\u0628\u0629");
      }
    }
    if (source.startsWith("true", position)) {
      position += 4;
      return;
    }
    if (source.startsWith("false", position)) {
      position += 5;
      return;
    }
    if (source.startsWith("null", position)) {
      position += 4;
      return;
    }
    if (character === "-" || character >= "0" && character <= "9") {
      readNumber();
      return;
    }
    fail13("unexpected token / \u0631\u0645\u0632 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639");
  };
  parseValue(0);
  skip();
  if (position !== source.length) fail13("trailing content / \u0645\u062D\u062A\u0648\u0649 \u0632\u0627\u0626\u062F \u0628\u0639\u062F JSON");
  let output = "";
  let inString = false;
  let escaped = false;
  for (const character of source) {
    if (inString) {
      output += character;
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
    } else if (character === '"') {
      inString = true;
      output += character;
    } else if (!isWhitespace(character)) {
      output += character;
    }
  }
  if (output.length > jsonMinifierLimits.maxInputCharacters) throw error3("output");
  return output;
}

// client/src/lib/area-converter.ts
var AREA_TO_SQUARE_METERS = Object.freeze({
  "square-meter": 1,
  "square-kilometer": 1e6,
  "square-centimeter": 1e-4,
  hectare: 1e4,
  // International acre: exactly 4,046.8564224 m².
  acre: 4046.8564224,
  // International foot: exactly 0.3048 m, hence exactly 0.09290304 m².
  "square-foot": 0.09290304,
  // International mile: exactly 1,609.344 m, hence exactly 2,589,988.110336 m².
  "square-mile": 2589988110336e-6
});
function parseAreaValue(value) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error("Area value must be a non-empty numeric string / \u0623\u062F\u062E\u0644 \u0642\u064A\u0645\u0629 \u0645\u0633\u0627\u062D\u0629 \u0631\u0642\u0645\u064A\u0629");
  }
  const input = value.trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(input)) {
    throw new Error("Area value must be a decimal number / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0631\u0642\u0645\u064B\u0627 \u0639\u0634\u0631\u064A\u064B\u0627");
  }
  const nonzero = /[1-9]/.test(input.split(/[eE]/)[0]);
  if (input.startsWith("-") && nonzero) {
    throw new Error("Area value must not be negative / \u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0633\u0627\u0644\u0628\u0629");
  }
  const parsed = Number(input);
  if (!Number.isFinite(parsed)) {
    throw new Error("Area value must be finite / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0631\u0642\u0645\u064B\u0627 \u0645\u062D\u062F\u0648\u062F\u064B\u0627");
  }
  if (parsed === 0 && nonzero) {
    throw new Error("Area value is below the supported numeric range / \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u062F\u0639\u0648\u0645");
  }
  return parsed;
}
function factorFor(unit) {
  if (!Object.prototype.hasOwnProperty.call(AREA_TO_SQUARE_METERS, unit)) {
    throw new Error(`Unsupported area unit / \u0648\u062D\u062F\u0629 \u0645\u0633\u0627\u062D\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629: ${String(unit)}`);
  }
  return AREA_TO_SQUARE_METERS[unit];
}
function convertArea(value, from, to) {
  const numericValue = parseAreaValue(value);
  const fromFactor = factorFor(from);
  const toFactor = factorFor(to);
  const squareMeters = numericValue * fromFactor;
  if (!Number.isFinite(squareMeters) || numericValue !== 0 && squareMeters === 0) {
    throw new Error("Area conversion exceeds the supported numeric range / \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u062F\u0639\u0648\u0645");
  }
  const converted = squareMeters / toFactor;
  if (!Number.isFinite(converted) || squareMeters !== 0 && converted === 0) {
    throw new Error("Area conversion exceeds the supported numeric range / \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u062F\u0639\u0648\u0645");
  }
  return converted;
}

// client/src/lib/url-cleaner.ts
var urlCleanerTrackingParameters = Object.freeze([
  "utm_*",
  "fbclid",
  "gclid"
]);
var urlCleanerLimits = Object.freeze({
  /** Maximum complete URL length accepted, in UTF-16 code units. */
  maxInputCharacters: 8192,
  /** Maximum number of ampersand-delimited query fields. */
  maxQueryParameters: 512,
  /** Maximum length of one raw query field. */
  maxParameterCharacters: 2048
});
var UrlCleanerError = class extends Error {
  constructor(code, message) {
    super(message);
    this.name = "UrlCleanerError";
    this.code = code;
  }
};
function fail7(code, message) {
  const arabic = {
    "invalid-input": "\u0623\u062F\u062E\u0644 \u0631\u0627\u0628\u0637\u064B\u0627 \u063A\u064A\u0631 \u0641\u0627\u0631\u063A",
    "input-too-large": "\u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0637\u0648\u0644",
    "invalid-url": "\u0627\u0644\u0631\u0627\u0628\u0637 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0623\u0648 \u064A\u062D\u062A\u0648\u064A \u062A\u0631\u0645\u064A\u0632\u064B\u0627 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D",
    "unsupported-protocol": "\u0644\u0627 \u064A\u064F\u062F\u0639\u0645 \u0625\u0644\u0627 HTTP \u0648HTTPS",
    "credentials-not-allowed": "\u0644\u0627 \u062A\u064F\u0642\u0628\u0644 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u064A \u062A\u062D\u062A\u0648\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0639\u062A\u0645\u0627\u062F",
    "query-too-large": "\u062A\u062A\u062C\u0627\u0648\u0632 \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629"
  };
  throw new UrlCleanerError(code, `${message} / ${arabic[code]}`);
}
function hasMalformedPercentEncoding(value) {
  return /%(?![0-9a-fA-F]{2})/.test(value);
}
function isTrackingName(rawName) {
  let name;
  try {
    name = decodeURIComponent(rawName.replace(/\+/g, " ")).toLowerCase();
  } catch {
    fail7("invalid-url", "The URL contains malformed percent-encoding.");
  }
  return name === "fbclid" || name === "gclid" || name.startsWith("utm_");
}
function cleanUrl(input) {
  if (typeof input !== "string" || input.length === 0) {
    fail7("invalid-input", "URL input must be a non-empty string.");
  }
  if (input.length > urlCleanerLimits.maxInputCharacters) {
    fail7("input-too-large", `URL exceeds the ${urlCleanerLimits.maxInputCharacters}-character limit.`);
  }
  if (/\s|[\u0000-\u001f\u007f]/.test(input) || hasMalformedPercentEncoding(input)) {
    fail7("invalid-url", "URL contains whitespace, control characters, or malformed encoding.");
  }
  let parsed;
  try {
    parsed = new URL(input);
  } catch {
    fail7("invalid-url", "URL must be a valid absolute HTTP(S) URL.");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    fail7("unsupported-protocol", "Only http:// and https:// URLs are supported.");
  }
  const authority = input.match(/^https?:\/\/([^/?#\\]+)/i)?.[1];
  if (!authority || input.includes("\\")) {
    fail7("invalid-url", "URL must use an unambiguous absolute HTTP(S) form.");
  }
  if (authority.includes("@") || parsed.username || parsed.password) {
    fail7("credentials-not-allowed", "URLs containing username or password are not accepted.");
  }
  const fragmentStart = input.indexOf("#");
  const queryStart = input.indexOf("?");
  if (queryStart < 0 || fragmentStart >= 0 && queryStart > fragmentStart) {
    return input;
  }
  const queryEnd = fragmentStart >= 0 ? fragmentStart : input.length;
  const rawQuery = input.slice(queryStart + 1, queryEnd);
  if (rawQuery.length === 0) return input;
  const fields = rawQuery.split("&");
  if (fields.length > urlCleanerLimits.maxQueryParameters || fields.some((field) => field.length > urlCleanerLimits.maxParameterCharacters)) {
    fail7("query-too-large", "URL query exceeds the supported parameter limits.");
  }
  const keptFields = fields.filter((field) => {
    const equals = field.indexOf("=");
    const rawName = equals < 0 ? field : field.slice(0, equals);
    return !isTrackingName(rawName);
  });
  if (keptFields.length === fields.length) return input;
  const beforeQuery = input.slice(0, queryStart);
  const fragment = fragmentStart >= 0 ? input.slice(fragmentStart) : "";
  return keptFields.length > 0 ? `${beforeQuery}?${keptFields.join("&")}${fragment}` : `${beforeQuery}${fragment}`;
}

// client/src/lib/markdown-link-extractor.ts
var markdownLinkExtractorLimits = {
  maxInputCharacters: 1e6,
  maxLinks: 1e4,
  maxResultCharacters: 2e6
};
var MarkdownLinkExtractorError = class extends Error {
  constructor(code, message) {
    super(message);
    this.name = "MarkdownLinkExtractorError";
    this.code = code;
  }
};
var escapePattern = /\\([\\`*{}\[\]()#+.!_>~-])/g;
var normalizeLabel = (value) => unescapeMarkdown(value).replace(/\s+/g, " ").trim().toLowerCase();
var unescapeMarkdown = (value) => value.replace(escapePattern, "$1");
function fail8(code, english, arabic) {
  throw new MarkdownLinkExtractorError(code, `${english} \u2014 ${arabic}`);
}
var WorkBudget = class {
  constructor(limit) {
    this.limit = limit;
    this.used = 0;
  }
  step(count = 1) {
    this.used += count;
    if (this.used > this.limit) {
      fail8("work-limit-exceeded", `Markdown processing exceeded the ${this.limit.toLocaleString()} work-unit limit`, `\u062A\u062C\u0627\u0648\u0632\u062A \u0645\u0639\u0627\u0644\u062C\u0629 Markdown \u062D\u062F \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0628\u0627\u0644\u063A ${this.limit.toLocaleString()} \u0648\u062D\u062F\u0629`);
    }
  }
};
function isWhitespace2(value, budget) {
  budget.step();
  return /\s/.test(value ?? "");
}
function findClosingBracket(source, open, budget) {
  let depth = 0;
  for (let i = open; i < source.length; i += 1) {
    budget.step();
    if (source[i] === "\\") {
      budget.step();
      i += 1;
      continue;
    }
    if (source[i] === "[") depth += 1;
    if (source[i] === "]" && --depth === 0) return i;
  }
  return -1;
}
function parseDestination(source, start, budget) {
  let i = start;
  while (isWhitespace2(source[i], budget)) i += 1;
  if (source[i] === "<") {
    let close = i + 1;
    for (; close < source.length; close += 1) {
      budget.step();
      if (source[close] === "\\") {
        budget.step();
        close += 1;
        continue;
      }
      if (source[close] === ">") break;
    }
    if (close >= source.length) return void 0;
    const url2 = unescapeMarkdown(source.slice(i + 1, close));
    i = close + 1;
    while (isWhitespace2(source[i], budget)) i += 1;
    const title2 = parseTitle(source, i, budget);
    return { url: url2, ...title2 ? { title: title2.value } : {}, end: title2 ? title2.end : i };
  }
  const begin = i;
  let depth = 0;
  for (; i < source.length; i += 1) {
    budget.step();
    if (source[i] === "\\") {
      budget.step();
      i += 1;
      continue;
    }
    if (source[i] === "(") depth += 1;
    else if (source[i] === ")") {
      if (depth === 0) break;
      depth -= 1;
    } else if (isWhitespace2(source[i], budget) && depth === 0) break;
  }
  if (i === begin) return void 0;
  const url = unescapeMarkdown(source.slice(begin, i));
  while (isWhitespace2(source[i], budget)) i += 1;
  const title = parseTitle(source, i, budget);
  return { url, ...title ? { title: title.value } : {}, end: title ? title.end : i };
}
function parseTitle(source, start, budget) {
  const opener = source[start];
  if (opener !== '"' && opener !== "'" && opener !== "(") return void 0;
  const closer = opener === "(" ? ")" : opener;
  for (let i = start + 1; i < source.length; i += 1) {
    budget.step();
    if (source[i] === "\\") {
      budget.step();
      i += 1;
      continue;
    }
    if (source[i] === closer) return { value: unescapeMarkdown(source.slice(start + 1, i)), end: i + 1 };
  }
  return void 0;
}
function protectCode(source, budget) {
  const protectedChars = new Uint8Array(source.length);
  let inFence = false;
  let fenceChar = "";
  let fenceLength = 0;
  let lineStart = 0;
  let lineEnd = 0;
  let lineNumber = 0;
  for (let i = 0; i <= source.length; i += 1) {
    budget.step();
    if (i !== source.length && source[i] !== "\n") continue;
    lineEnd = i;
    lineNumber += 1;
    let markerStart = lineStart;
    while (markerStart < lineEnd && markerStart - lineStart < 3 && source[markerStart] === " ") {
      budget.step();
      markerStart += 1;
    }
    let marker = source[markerStart];
    let markerLength = 0;
    if (marker === "`" || marker === "~") {
      while (markerStart + markerLength < lineEnd && source[markerStart + markerLength] === marker) {
        budget.step();
        markerLength += 1;
      }
    }
    const isFence = markerLength >= 3;
    const closesFence = isFence && marker === fenceChar && markerLength >= fenceLength;
    if (isFence && !inFence) {
      inFence = true;
      fenceChar = marker;
      fenceLength = markerLength;
    } else if (closesFence) inFence = false;
    if (inFence || closesFence) {
      for (let j = lineStart; j < lineEnd; j += 1) {
        budget.step();
        protectedChars[j] = 1;
      }
    }
    lineStart = i + 1;
  }
  const pending = /* @__PURE__ */ new Map();
  for (let i = 0; i < source.length; ) {
    budget.step();
    if (protectedChars[i] || source[i] !== "`") {
      i += 1;
      continue;
    }
    const start = i;
    let run = 0;
    while (i < source.length && source[i] === "`") {
      budget.step();
      run += 1;
      i += 1;
    }
    const opener = pending.get(run);
    if (opener === void 0) pending.set(run, start);
    else {
      pending.delete(run);
      for (let j = opener; j < i; j += 1) {
        budget.step();
        protectedChars[j] = 1;
      }
    }
  }
  return protectedChars;
}
function collectReferences(source, protectedChars, budget) {
  const definitions = /* @__PURE__ */ new Map();
  const definitionLines = /* @__PURE__ */ new Set();
  let offset = 0;
  let line = 1;
  for (let lineEnd = 0; lineEnd <= source.length; lineEnd += 1) {
    budget.step();
    if (lineEnd < source.length && source[lineEnd] !== "\n") continue;
    const lineText = source.slice(offset, lineEnd);
    let contentStart = 0;
    while (contentStart < lineText.length && contentStart < 3 && lineText[contentStart] === " ") {
      budget.step();
      contentStart += 1;
    }
    let labelEnd = contentStart;
    while (labelEnd < lineText.length && lineText[labelEnd] !== "]") {
      budget.step();
      labelEnd += 1;
    }
    if (lineText[contentStart] === "[" && labelEnd > contentStart + 1 && lineText[labelEnd + 1] === ":") {
      definitionLines.add(offset);
      const label = lineText.slice(contentStart + 1, labelEnd);
      const destinationStart = labelEnd + 2;
      const destination = parseDestination(lineText, destinationStart, budget);
      let safe = Boolean(destination && destination.url);
      for (let n = destinationStart; safe && n < lineText.length; n += 1) {
        budget.step();
        if (protectedChars[offset + n]) safe = false;
      }
      if (destination) {
        for (let n = destination.end; n < lineText.length; n += 1) {
          budget.step();
          if (!/\s/.test(lineText[n])) safe = false;
        }
      }
      if (safe && destination) {
        const id = normalizeLabel(label);
        if (!definitions.has(id)) definitions.set(id, { url: destination.url, ...destination.title ? { title: destination.title } : {}, line });
      }
    }
    offset = lineEnd + 1;
    line += 1;
  }
  return { definitions, definitionLines };
}
function extractMarkdownLinks(markdown, options = {}) {
  if (typeof markdown !== "string") fail8("invalid-input", "Markdown input must be a string", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 Markdown \u0646\u0635\u064B\u0627");
  const maxInput = options.maxInputCharacters ?? markdownLinkExtractorLimits.maxInputCharacters;
  const maxLinks = options.maxLinks ?? markdownLinkExtractorLimits.maxLinks;
  if (!Number.isInteger(maxInput) || maxInput < 1 || maxInput > markdownLinkExtractorLimits.maxInputCharacters) fail8("invalid-input", "maxInputCharacters must be a positive integer within the default maximum", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 maxInputCharacters \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u0648\u062C\u0628\u064B\u0627 \u0648\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062F \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A");
  if (!Number.isInteger(maxLinks) || maxLinks < 1 || maxLinks > markdownLinkExtractorLimits.maxLinks) fail8("invalid-input", "maxLinks must be a positive integer within the default maximum", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 maxLinks \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u0648\u062C\u0628\u064B\u0627 \u0648\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062F \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A");
  if (markdown.length > maxInput) fail8("input-too-large", `Markdown exceeds the ${maxInput.toLocaleString()} character limit`, `\u064A\u062A\u062C\u0627\u0648\u0632 Markdown \u062D\u062F ${maxInput.toLocaleString()} \u062D\u0631\u0641`);
  const budget = new WorkBudget(maxInput * 12 + maxLinks * 4 + 1024);
  const protectedChars = protectCode(markdown, budget);
  const { definitions: references, definitionLines } = collectReferences(markdown, protectedChars, budget);
  const links = [];
  let resultCharacters = 0;
  const add2 = (link) => {
    if (links.length >= maxLinks) fail8("too-many-links", `Markdown contains more than ${maxLinks.toLocaleString()} links`, `\u064A\u062D\u062A\u0648\u064A Markdown \u0639\u0644\u0649 \u0623\u0643\u062B\u0631 \u0645\u0646 ${maxLinks.toLocaleString()} \u0631\u0627\u0628\u0637`);
    resultCharacters += link.url.length + link.text.length + (link.title?.length ?? 0) + (link.referenceId?.length ?? 0) + 128;
    if (resultCharacters > markdownLinkExtractorLimits.maxResultCharacters) fail8("output-too-large", "Extracted links exceed the output size limit", "\u062A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C\u0629 \u062D\u062F \u062D\u062C\u0645 \u0627\u0644\u0646\u0627\u062A\u062C");
    links.push(link);
  };
  let line = 1;
  for (let i = 0; i < markdown.length; i += 1) {
    budget.step();
    if (markdown[i] === "\n") {
      line += 1;
      continue;
    }
    if (protectedChars[i] || markdown[i] === "\\" || i > 0 && markdown[i - 1] === "\\") continue;
    if ((i === 0 || markdown[i - 1] === "\n") && definitionLines.has(i)) {
      while (i < markdown.length && markdown[i] !== "\n") {
        budget.step();
        i += 1;
      }
      i -= 1;
      continue;
    }
    const image = markdown[i] === "!" && markdown[i + 1] === "[";
    if (markdown[i] !== "[" && !image) continue;
    const open = image ? i + 1 : i;
    const close = findClosingBracket(markdown, open, budget);
    if (close < 0) continue;
    const text3 = unescapeMarkdown(markdown.slice(open + 1, close));
    const next = markdown[close + 1];
    if (next === "(") {
      const destination = parseDestination(markdown, close + 2, budget);
      if (destination && markdown[destination.end] === ")") {
        add2({ kind: "inline", isImage: image, url: destination.url, text: text3, ...destination.title ? { title: destination.title } : {}, line });
        for (let j = i; j <= destination.end; j += 1) {
          budget.step();
          if (markdown[j] === "\n") line += 1;
        }
        i = destination.end;
        continue;
      }
    }
    let referenceId;
    let end = close;
    if (next === "[") {
      const refClose = findClosingBracket(markdown, close + 1, budget);
      if (refClose >= 0) {
        referenceId = normalizeLabel(markdown.slice(close + 2, refClose) || text3);
        end = refClose;
      }
    } else referenceId = normalizeLabel(text3);
    const definition = referenceId ? references.get(referenceId) : void 0;
    if (definition) {
      add2({ kind: "reference", isImage: image, url: definition.url, text: text3, ...definition.title ? { title: definition.title } : {}, referenceId, line });
      for (let j = i; j <= end; j += 1) {
        budget.step();
        if (markdown[j] === "\n") line += 1;
      }
      i = end;
    }
  }
  return { links, referenceCount: references.size };
}

// client/src/lib/ascii-code-converter.ts
var ASCII_MIN_CODE = 0;
var ASCII_MAX_CODE = 127;
var asciiCodeConverterLimits = Object.freeze({
  maxTextCharacters: 1e5,
  maxCodes: 1e5,
  maxCodeInputCharacters: 4e5
});
var AsciiCodeConverterError = class extends Error {
  constructor(code, message) {
    super(message);
    this.name = "AsciiCodeConverterError";
    this.code = code;
  }
};
function assertString(value, field) {
  if (typeof value !== "string") {
    throw new AsciiCodeConverterError(
      "invalid-input-type",
      `${field} must be a string / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 ${field} \u0646\u0635\u064B\u0627`
    );
  }
}
function assertCode(code, index) {
  if (typeof code !== "number" || !Number.isInteger(code) || !Number.isSafeInteger(code)) {
    throw new AsciiCodeConverterError(
      "invalid-code",
      `ASCII code at index ${index} must be a safe integer / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0643\u0648\u062F ASCII \u0641\u064A \u0627\u0644\u0645\u0648\u0636\u0639 ${index} \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0622\u0645\u0646\u064B\u0627`
    );
  }
  if (code < ASCII_MIN_CODE || code > ASCII_MAX_CODE) {
    throw new AsciiCodeConverterError(
      "code-out-of-range",
      `ASCII code at index ${index} must be between 0 and 127 / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0643\u0648\u062F ASCII \u0641\u064A \u0627\u0644\u0645\u0648\u0636\u0639 ${index} \u0628\u064A\u0646 0 \u0648127`
    );
  }
}
function textToAsciiCodes(text3) {
  assertString(text3, "text");
  if (text3.length > asciiCodeConverterLimits.maxTextCharacters) {
    throw new AsciiCodeConverterError(
      "input-too-large",
      `Text exceeds the ${asciiCodeConverterLimits.maxTextCharacters.toLocaleString()} character limit / \u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0646\u0635 \u062D\u062F ${asciiCodeConverterLimits.maxTextCharacters.toLocaleString()} \u0645\u062D\u0631\u0641`
    );
  }
  const codes = new Array(text3.length);
  for (let index = 0; index < text3.length; index += 1) {
    const code = text3.charCodeAt(index);
    if (code < ASCII_MIN_CODE || code > ASCII_MAX_CODE) {
      throw new AsciiCodeConverterError(
        "invalid-ascii-character",
        `Character at index ${index} is not ASCII (expected code 0..127) / \u0627\u0644\u0645\u062D\u0631\u0641 \u0641\u064A \u0627\u0644\u0645\u0648\u0636\u0639 ${index} \u0644\u064A\u0633 ASCII (\u0627\u0644\u0645\u062A\u0648\u0642\u0639 0..127)`
      );
    }
    codes[index] = code;
  }
  return codes;
}
function asciiCodesToDecimal(codes) {
  if (!Array.isArray(codes)) {
    throw new AsciiCodeConverterError(
      "invalid-input-type",
      "codes must be an array / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0645\u0635\u0641\u0648\u0641\u0629"
    );
  }
  if (codes.length > asciiCodeConverterLimits.maxCodes) {
    throw new AsciiCodeConverterError(
      "input-too-large",
      `Code list exceeds the ${asciiCodeConverterLimits.maxCodes.toLocaleString()} code limit / \u062A\u062C\u0627\u0648\u0632\u062A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u0643\u0648\u0627\u062F \u062D\u062F ${asciiCodeConverterLimits.maxCodes.toLocaleString()} \u0643\u0648\u062F`
    );
  }
  codes.forEach((code, index) => assertCode(code, index));
  return codes.join(" ");
}
function parseDecimalCodes(input) {
  assertString(input, "code input");
  if (input.length > asciiCodeConverterLimits.maxCodeInputCharacters) {
    throw new AsciiCodeConverterError(
      "input-too-large",
      `Code input exceeds the ${asciiCodeConverterLimits.maxCodeInputCharacters.toLocaleString()} character limit / \u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0623\u0643\u0648\u0627\u062F \u062D\u062F ${asciiCodeConverterLimits.maxCodeInputCharacters.toLocaleString()} \u0645\u062D\u0631\u0641`
    );
  }
  const trimmed = input.trim();
  if (trimmed === "") return [];
  const commaParts = trimmed.split(",");
  if (commaParts.some((part) => part.trim() === "")) {
    throw new AsciiCodeConverterError(
      "invalid-code-list",
      "Code input contains an empty value / \u064A\u062D\u062A\u0648\u064A \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u0641\u0627\u0631\u063A\u0629"
    );
  }
  const tokens = commaParts.flatMap((part) => part.trim().split(/\s+/));
  if (tokens.length > asciiCodeConverterLimits.maxCodes) {
    throw new AsciiCodeConverterError(
      "invalid-code-list",
      "Code input contains too many or empty values / \u064A\u062D\u062A\u0648\u064A \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0639\u0644\u0649 \u0642\u064A\u0645 \u0643\u062B\u064A\u0631\u0629 \u062C\u062F\u064B\u0627 \u0623\u0648 \u0641\u0627\u0631\u063A\u0629"
    );
  }
  return tokens.map((token, index) => {
    if (!/^\d+$/.test(token)) {
      throw new AsciiCodeConverterError(
        "invalid-code",
        `Invalid decimal ASCII code at index ${index} / \u0643\u0648\u062F ASCII \u0639\u0634\u0631\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0641\u064A \u0627\u0644\u0645\u0648\u0636\u0639 ${index}`
      );
    }
    const code = Number(token);
    if (!Number.isSafeInteger(code)) {
      throw new AsciiCodeConverterError(
        "invalid-code",
        `ASCII code at index ${index} is too large / \u0643\u0648\u062F ASCII \u0641\u064A \u0627\u0644\u0645\u0648\u0636\u0639 ${index} \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627`
      );
    }
    assertCode(code, index);
    return code;
  });
}
function decimalCodesToText(input) {
  const codes = parseDecimalCodes(input);
  let result = "";
  for (let index = 0; index < codes.length; index += 8192) {
    result += String.fromCharCode(...codes.slice(index, index + 8192));
  }
  return result;
}

// client/src/lib/sql-in-clause.ts
var sqlInClauseLimits = {
  maxValues: 1e4,
  maxValueCharacters: 1e4,
  maxInputCharacters: 1e6,
  maxOutputCharacters: 2e6
};
function fail9(message) {
  throw new Error(message);
}
function validateText(value, index) {
  if (value.includes("\0")) {
    fail9(`Value ${index + 1} must not contain NUL characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u062D\u062A\u0648\u064A \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0639\u0644\u0649 \u0645\u062D\u0627\u0631\u0641 NUL`);
  }
  for (let offset = 0; offset < value.length; offset += 1) {
    const code = value.charCodeAt(offset);
    if (code >= 55296 && code <= 56319) {
      const next = value.charCodeAt(offset + 1);
      if (next >= 56320 && next <= 57343) {
        offset += 1;
        continue;
      }
      fail9(`Value ${index + 1} must contain valid Unicode characters / \u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0639\u0644\u0649 \u0645\u062D\u0627\u0631\u0641 Unicode \u0635\u062D\u064A\u062D\u0629`);
    }
    if (code >= 56320 && code <= 57343) {
      fail9(`Value ${index + 1} must contain valid Unicode characters / \u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0639\u0644\u0649 \u0645\u062D\u0627\u0631\u0641 Unicode \u0635\u062D\u064A\u062D\u0629`);
    }
  }
  if (value.length > sqlInClauseLimits.maxValueCharacters) {
    fail9(`Value ${index + 1} exceeds the maximum length of ${sqlInClauseLimits.maxValueCharacters} characters / \u062A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0627\u0644\u0628\u0627\u0644\u063A ${sqlInClauseLimits.maxValueCharacters} \u0645\u062D\u0631\u0641\u064B\u0627`);
  }
}
function quoteSqliteText(value) {
  return `'${value.replaceAll("'", "''")}'`;
}
function formatSqlNumber(value, index = 0) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    fail9(`Value ${index + 1} must be a finite number / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0631\u0642\u0645\u064B\u0627 \u0645\u0646\u062A\u0647\u064A\u064B\u0627`);
  }
  if (Number.isInteger(value) && !Number.isSafeInteger(value)) {
    fail9(`Value ${index + 1} is not safely representable / \u0644\u0627 \u064A\u0645\u0643\u0646 \u062A\u0645\u062B\u064A\u0644 \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0628\u0623\u0645\u0627\u0646`);
  }
  const formatted = String(value);
  if (!/^-?(?:\d+(?:\.\d+)?|\d+e[+-]?\d+)$/i.test(formatted)) {
    fail9(`Value ${index + 1} has an unsupported numeric format / \u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0642\u0645\u064A\u0629 ${index + 1} \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645`);
  }
  return formatted;
}
function inferType(values) {
  return typeof values[0] === "number" ? "number" : "text";
}
function generateSqlInClause(values, options = {}) {
  if (!Array.isArray(values)) fail9("Values must be an array / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645 \u0645\u0635\u0641\u0648\u0641\u0629");
  if (values.length === 0) fail9("Values must not be empty / \u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645 \u0641\u0627\u0631\u063A\u0629");
  if (values.length > sqlInClauseLimits.maxValues) {
    fail9(`Values exceed the maximum of ${sqlInClauseLimits.maxValues} items / \u062A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0627\u0644\u0628\u0627\u0644\u063A ${sqlInClauseLimits.maxValues} \u0639\u0646\u0635\u0631\u064B\u0627`);
  }
  const valueType = options.valueType ?? inferType(values);
  if (valueType !== "text" && valueType !== "number") {
    fail9("valueType must be text or number / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0646\u0648\u0639 \u0627\u0644\u0642\u064A\u0645\u0629 text \u0623\u0648 number");
  }
  let inputCharacters = 0;
  for (const [index, value] of values.entries()) {
    if (valueType === "text") {
      if (typeof value !== "string") fail9(`Value ${index + 1} must be text / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0646\u0635\u064B\u0627`);
      validateText(value, index);
    } else {
      if (typeof value !== "number") fail9(`Value ${index + 1} must be a number / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0642\u064A\u0645\u0629 ${index + 1} \u0631\u0642\u0645\u064B\u0627`);
      formatSqlNumber(value, index);
    }
    inputCharacters += String(value).length;
    if (inputCharacters > sqlInClauseLimits.maxInputCharacters) {
      fail9(`Input exceeds the maximum of ${sqlInClauseLimits.maxInputCharacters} characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0627\u0644\u0628\u0627\u0644\u063A ${sqlInClauseLimits.maxInputCharacters} \u0645\u062D\u0631\u0641`);
    }
  }
  const literals = values.map(
    (value, index) => valueType === "text" ? quoteSqliteText(value) : formatSqlNumber(value, index)
  );
  const output = `(${literals.join(",\n")})`;
  if (output.length > sqlInClauseLimits.maxOutputCharacters) {
    fail9(`Output exceeds the maximum of ${sqlInClauseLimits.maxOutputCharacters} characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0646\u0627\u062A\u062C \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0627\u0644\u0628\u0627\u0644\u063A ${sqlInClauseLimits.maxOutputCharacters} \u0645\u062D\u0631\u0641`);
  }
  return output;
}

// client/src/lib/css-relative-units.ts
var DEFAULT_FONT_SIZE = 16;
var NUMERIC_LITERAL = /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
function hasNonZeroSignificand(value) {
  const significand = value.replace(/^\+/, "").split(/[eE]/, 1)[0];
  return /[1-9]/.test(significand);
}
function parseNonNegativeFinite(value, label) {
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw new RangeError(`${label} must be a finite number`);
    }
    if (value < 0) {
      throw new RangeError(`${label} must be non-negative`);
    }
    return value;
  }
  if (typeof value !== "string" || value.trim() === "" || !NUMERIC_LITERAL.test(value.trim())) {
    throw new TypeError(`${label} must be a non-empty numeric string or finite number`);
  }
  const trimmed = value.trim();
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    throw new RangeError(`${label} must be finite and within the supported numeric range`);
  }
  if (parsed === 0 && hasNonZeroSignificand(trimmed)) {
    throw new RangeError(`${label} underflows the supported numeric range`);
  }
  if (parsed < 0) {
    throw new RangeError(`${label} must be non-negative`);
  }
  return parsed;
}
function parseFontSize(value, label) {
  const parsed = parseNonNegativeFinite(value ?? DEFAULT_FONT_SIZE, label);
  if (parsed === 0) {
    throw new RangeError(`${label} must be greater than zero`);
  }
  return parsed;
}
function checkedArithmetic(operation, left, right, result) {
  if (!Number.isFinite(result)) {
    throw new RangeError(`${operation} exceeds the supported numeric range`);
  }
  if (left !== 0 && right !== 0 && result === 0) {
    throw new RangeError(`${operation} underflows the supported numeric range`);
  }
  return result;
}
function toPixels(value, unit, rootFontSize, contextFontSize) {
  if (unit === "px") return value;
  const fontSize = unit === "rem" ? rootFontSize : contextFontSize;
  return checkedArithmetic(`${unit} to px conversion`, value, fontSize, value * fontSize);
}
function fromPixels(value, unit, rootFontSize, contextFontSize) {
  if (unit === "px") return value;
  const fontSize = unit === "rem" ? rootFontSize : contextFontSize;
  return checkedArithmetic(`px to ${unit} conversion`, value, fontSize, value / fontSize);
}
function convertCssRelativeUnit(value, from, to, options = {}) {
  if (from !== "px" && from !== "rem" && from !== "em") {
    throw new RangeError(`Unsupported CSS relative unit: ${String(from)}`);
  }
  if (to !== "px" && to !== "rem" && to !== "em") {
    throw new RangeError(`Unsupported CSS relative unit: ${String(to)}`);
  }
  const numericValue = parseNonNegativeFinite(value, "CSS length");
  const rootFontSize = parseFontSize(options.rootFontSize, "rootFontSize");
  const contextFontSize = parseFontSize(options.contextFontSize, "contextFontSize");
  if (from === to) return numericValue;
  const pixels = toPixels(numericValue, from, rootFontSize, contextFontSize);
  return fromPixels(pixels, to, rootFontSize, contextFontSize);
}

// client/src/lib/fuel-cost-calculator.ts
var FuelCostValidationError = class extends Error {
  constructor(code, message, field) {
    super(message);
    this.name = "FuelCostValidationError";
    this.code = code;
    this.field = field;
  }
};
var DECIMAL_PATTERN = /^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?$/;
function inputLabel(field) {
  return field === "distanceKm" ? "distanceKm" : field === "consumptionLitersPer100Km" ? "consumptionLitersPer100Km" : "pricePerLiter";
}
function parseFuelNumber(value, field) {
  const label = inputLabel(field);
  if (typeof value === "number") {
    if (Number.isNaN(value) || !Number.isFinite(value)) {
      throw new FuelCostValidationError("NON_FINITE", `${label} must be a finite decimal number`, field);
    }
    return value;
  }
  if (typeof value !== "string" || value.trim() === "" || !DECIMAL_PATTERN.test(value.trim())) {
    throw new FuelCostValidationError("INVALID_DECIMAL", `${label} must be a decimal number`, field);
  }
  const normalized = value.trim();
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    throw new FuelCostValidationError("NON_FINITE", `${label} exceeds the supported finite numeric range`, field);
  }
  const mantissa = normalized.split(/[eE]/, 1)[0];
  if (parsed === 0 && /[1-9]/.test(mantissa)) {
    throw new FuelCostValidationError("UNDERFLOW", `${label} is below the supported numeric range`, field);
  }
  return parsed;
}
function assertFiniteResult(value, operation, nonZeroExpected = false) {
  if (!Number.isFinite(value)) {
    throw new FuelCostValidationError("OVERFLOW", `${operation} exceeds the supported numeric range`);
  }
  if (nonZeroExpected && value === 0) {
    throw new FuelCostValidationError("UNDERFLOW", `${operation} is below the supported numeric range`);
  }
  return value;
}
function calculateFuelCost(input) {
  const distanceKm = parseFuelNumber(input.distanceKm, "distanceKm");
  const consumptionLitersPer100Km = parseFuelNumber(input.consumptionLitersPer100Km, "consumptionLitersPer100Km");
  const pricePerLiter = parseFuelNumber(input.pricePerLiter, "pricePerLiter");
  if (distanceKm <= 0) {
    throw new FuelCostValidationError("OUT_OF_RANGE", "distanceKm must be greater than zero", "distanceKm");
  }
  if (consumptionLitersPer100Km <= 0) {
    throw new FuelCostValidationError("OUT_OF_RANGE", "consumptionLitersPer100Km must be greater than zero", "consumptionLitersPer100Km");
  }
  if (pricePerLiter < 0) {
    throw new FuelCostValidationError("OUT_OF_RANGE", "pricePerLiter cannot be negative", "pricePerLiter");
  }
  const fuelProduct = assertFiniteResult(distanceKm * consumptionLitersPer100Km, "Fuel quantity multiplication", true);
  const fuelLiters = assertFiniteResult(fuelProduct / 100, "Fuel quantity", true);
  const totalCost = assertFiniteResult(fuelLiters * pricePerLiter, "Total fuel cost", pricePerLiter !== 0);
  const costPerKm = assertFiniteResult(totalCost / distanceKm, "Cost per kilometre", totalCost !== 0);
  return {
    fuelLiters,
    totalCost,
    costPerKm,
    inputs: { distanceKm, consumptionLitersPer100Km, pricePerLiter },
    precision: { arithmetic: "IEEE-754 binary64", significantDigits: 15, finite: true }
  };
}

// client/src/lib/aspect-ratio-calculator.ts
var MAX_SAFE = Number.MAX_SAFE_INTEGER;
function assertPositiveSafeInteger(value, name) {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive safe integer`);
  }
}
function gcd(a, b) {
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}
function validatedLimits(options) {
  const maxDimension = options.maxDimension ?? MAX_SAFE;
  const maxArea = options.maxArea ?? MAX_SAFE;
  assertPositiveSafeInteger(maxDimension, "maxDimension");
  assertPositiveSafeInteger(maxArea, "maxArea");
  return { maxDimension, maxArea };
}
function assertWithinLimits(dimensions, maxDimension, maxArea) {
  if (dimensions.width > maxDimension || dimensions.height > maxDimension) {
    throw new RangeError("calculated dimensions exceed maxDimension");
  }
  if (BigInt(dimensions.width) * BigInt(dimensions.height) > BigInt(maxArea)) {
    throw new RangeError("calculated dimensions exceed maxArea");
  }
}
function roundRatio(numerator, denominator, rounding) {
  const numeratorBigInt = numerator;
  const denominatorBigInt = BigInt(denominator);
  const quotient = numeratorBigInt / denominatorBigInt;
  const remainder = numeratorBigInt % denominatorBigInt;
  const rounded = rounding === "floor" ? quotient : rounding === "ceil" ? quotient + (remainder === 0n ? 0n : 1n) : quotient + (remainder * 2n >= denominatorBigInt ? 1n : 0n);
  if (rounded > BigInt(MAX_SAFE)) {
    throw new RangeError("calculated dimension exceeds the safe integer range");
  }
  return Number(rounded);
}
function simplifyAspectRatio(width, height) {
  assertPositiveSafeInteger(width, "width");
  assertPositiveSafeInteger(height, "height");
  const divisor = gcd(width, height);
  return { width: width / divisor, height: height / divisor };
}
function calculateAspectRatioDimensions(input) {
  const { baseWidth, baseHeight, targetWidth, targetHeight } = input;
  assertPositiveSafeInteger(baseWidth, "baseWidth");
  assertPositiveSafeInteger(baseHeight, "baseHeight");
  const hasTargetWidth = targetWidth !== void 0;
  const hasTargetHeight = targetHeight !== void 0;
  if (hasTargetWidth === hasTargetHeight) {
    throw new TypeError("provide exactly one of targetWidth or targetHeight");
  }
  if (hasTargetWidth) assertPositiveSafeInteger(targetWidth, "targetWidth");
  if (hasTargetHeight) assertPositiveSafeInteger(targetHeight, "targetHeight");
  const { maxDimension, maxArea } = validatedLimits(input);
  const rounding = input.rounding ?? "nearest";
  if (rounding !== "nearest" && rounding !== "floor" && rounding !== "ceil") {
    throw new RangeError("rounding must be nearest, floor, or ceil");
  }
  const dimensions = hasTargetWidth ? { width: targetWidth, height: roundRatio(BigInt(targetWidth) * BigInt(baseHeight), baseWidth, rounding) } : { width: roundRatio(BigInt(targetHeight) * BigInt(baseWidth), baseHeight, rounding), height: targetHeight };
  assertPositiveSafeInteger(dimensions.width, "calculated width");
  assertPositiveSafeInteger(dimensions.height, "calculated height");
  assertWithinLimits(dimensions, maxDimension, maxArea);
  return dimensions;
}

// client/src/lib/hashtag-extractor.ts
var hashtagExtractorLimits = {
  maxInputCharacters: 1e6,
  maxResults: 1e4
};
var HashtagExtractorError = class extends Error {
  constructor(code, message) {
    super(message);
    this.name = "HashtagExtractorError";
    this.code = code;
  }
};
function fail10(code, english, arabic) {
  throw new HashtagExtractorError(code, `${english} \u2014 ${arabic}`);
}
function validatePositiveLimit(value, name, arabicName, maximum) {
  if (!Number.isInteger(value) || value < 1 || value > maximum) {
    fail10(
      "invalid-input",
      `${name} must be a positive integer no greater than ${maximum.toLocaleString()}`,
      `\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 ${arabicName} \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u0648\u062C\u0628\u064B\u0627 \u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 ${maximum.toLocaleString()}`
    );
  }
}
function extractHashtags(text3, options = {}) {
  if (typeof text3 !== "string") {
    fail10("invalid-input", "Hashtag input must be a string", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0648\u0633\u0648\u0645 \u0646\u0635\u064B\u0627");
  }
  const maxInputCharacters = options.maxInputCharacters ?? hashtagExtractorLimits.maxInputCharacters;
  const maxResults = options.maxResults ?? hashtagExtractorLimits.maxResults;
  validatePositiveLimit(maxInputCharacters, "maxInputCharacters", "maxInputCharacters", hashtagExtractorLimits.maxInputCharacters);
  validatePositiveLimit(maxResults, "maxResults", "maxResults", hashtagExtractorLimits.maxResults);
  if (typeof options.unique !== "undefined" && typeof options.unique !== "boolean") {
    fail10("invalid-input", "unique must be a boolean", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 unique \u0642\u064A\u0645\u0629 \u0645\u0646\u0637\u0642\u064A\u0629");
  }
  if (text3.length > maxInputCharacters) {
    fail10(
      "input-too-large",
      `Hashtag input exceeds the ${maxInputCharacters.toLocaleString()} character limit`,
      `\u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0648\u0633\u0648\u0645 \u062D\u062F ${maxInputCharacters.toLocaleString()} \u062D\u0631\u0641`
    );
  }
  const candidatePattern = /(^|[^\p{L}\p{M}\p{N}\p{Pc}#])#([\p{L}\p{N}][\p{L}\p{M}\p{N}\p{Pc}]*)/gu;
  const hashtags = [];
  const seen = /* @__PURE__ */ new Set();
  let occurrenceCount = 0;
  let match;
  while ((match = candidatePattern.exec(text3)) !== null) {
    occurrenceCount += 1;
    const hashtag = `#${match[2]}`;
    if (options.unique === true) {
      if (seen.has(hashtag)) continue;
      seen.add(hashtag);
    }
    if (hashtags.length >= maxResults) {
      fail10(
        "too-many-results",
        `Input contains more than ${maxResults.toLocaleString()} hashtag results`,
        `\u064A\u062D\u062A\u0648\u064A \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0639\u0644\u0649 \u0623\u0643\u062B\u0631 \u0645\u0646 ${maxResults.toLocaleString()} \u0646\u062A\u064A\u062C\u0629 \u0648\u0633\u0645`
      );
    }
    hashtags.push(hashtag);
  }
  return { hashtags, occurrenceCount };
}

// client/src/lib/json-validator-diagnostics.ts
var jsonValidatorDiagnosticsLimits = {
  maxInputCharacters: 25e4,
  maxDepth: 256,
  maxValues: 5e4
};
function validateJsonWithDiagnostics(sourceInput) {
  const duplicateKeys = "allowed";
  const source = typeof sourceInput === "string" ? sourceInput : "";
  if (typeof sourceInput !== "string" || sourceInput.length === 0) {
    return invalid("input", "Input must be a non-empty string / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0646\u0635\u064B\u0627 \u063A\u064A\u0631 \u0641\u0627\u0631\u063A", 0);
  }
  if (source.length > jsonValidatorDiagnosticsLimits.maxInputCharacters) {
    const offset = jsonValidatorDiagnosticsLimits.maxInputCharacters;
    return invalid(
      "limit-input",
      `Resource limit exceeded: input exceeds ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString("en-US")} UTF-16 characters / \u062A\u062C\u0627\u0648\u0632 \u062D\u062F \u0627\u0644\u0645\u0648\u0627\u0631\u062F: \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString("en-US")} \u0648\u062D\u062F\u0629 UTF-16`,
      offset,
      "The exact offending JSON construct may occur later in the truncated input."
    );
  }
  let index = 0;
  let values = 0;
  const fail13 = (code, message, at = index, uncertainty) => {
    throw { code, message, at, uncertainty };
  };
  const skipWhitespace = () => {
    while (index < source.length && isJsonWhitespace(source[index])) index++;
  };
  const countValue = (depth) => {
    if (depth > jsonValidatorDiagnosticsLimits.maxDepth) {
      fail13(
        "limit-depth",
        `Resource limit exceeded: JSON nesting exceeds ${jsonValidatorDiagnosticsLimits.maxDepth} levels / \u062A\u062C\u0627\u0648\u0632 \u062D\u062F \u0627\u0644\u0645\u0648\u0627\u0631\u062F: \u064A\u062A\u062C\u0627\u0648\u0632 \u062A\u062F\u0627\u062E\u0644 JSON ${jsonValidatorDiagnosticsLimits.maxDepth} \u0645\u0633\u062A\u0648\u0649`,
        index,
        "The boundary is exact; the precise construct that would exceed the limit is not classified further."
      );
    }
    values++;
    if (values > jsonValidatorDiagnosticsLimits.maxValues) {
      fail13(
        "limit-values",
        `Resource limit exceeded: JSON exceeds ${jsonValidatorDiagnosticsLimits.maxValues.toLocaleString("en-US")} values / \u062A\u062C\u0627\u0648\u0632 \u062D\u062F \u0627\u0644\u0645\u0648\u0627\u0631\u062F: \u064A\u062A\u062C\u0627\u0648\u0632 JSON ${jsonValidatorDiagnosticsLimits.maxValues.toLocaleString("en-US")} \u0642\u064A\u0645\u0629`,
        index,
        "The boundary is exact; no further parsing was performed under the resource budget."
      );
    }
  };
  const readString = () => {
    const start = index;
    index++;
    while (index < source.length) {
      const character = source[index];
      if (character === '"') {
        index++;
        return;
      }
      if (character < " ") fail13("syntax", "Unescaped control character in string / \u0645\u062D\u0631\u0641 \u062A\u062D\u0643\u0645 \u063A\u064A\u0631 \u0645\u0647\u0631\u0648\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0646\u0635", index);
      if (character === "\\") {
        const escapeAt = index;
        index++;
        if (index >= source.length) fail13("syntax", "Unterminated string escape / \u062A\u0633\u0644\u0633\u0644 \u0647\u0631\u0648\u0628 \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644", escapeAt);
        const escaped = source[index++];
        if (escaped === "u") {
          if (index + 4 > source.length || !/^[0-9a-fA-F]{4}$/.test(source.slice(index, index + 4))) {
            fail13("syntax", "Invalid Unicode escape / \u0647\u0631\u0648\u0628 Unicode \u063A\u064A\u0631 \u0635\u0627\u0644\u062D", index);
          }
          index += 4;
        } else if (!'"\\/bfnrt'.includes(escaped)) {
          fail13("syntax", "Invalid string escape / \u062A\u0633\u0644\u0633\u0644 \u0647\u0631\u0648\u0628 \u0646\u0635\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D", index - 1);
        }
      } else index++;
    }
    fail13("syntax", "Unterminated string / \u0646\u0635 \u063A\u064A\u0631 \u0645\u063A\u0644\u0642", start);
  };
  const readNumber = () => {
    const start = index;
    if (source[index] === "-") index++;
    if (source[index] === "0") index++;
    else if (isDigitOneToNine(source[index])) {
      while (isDigit(source[index])) index++;
    } else fail13("syntax", "Invalid number / \u0631\u0642\u0645 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D", start);
    if (source[index] === ".") {
      index++;
      if (!isDigit(source[index])) fail13("syntax", "Digits required after decimal point / \u0623\u0631\u0642\u0627\u0645 \u0645\u0637\u0644\u0648\u0628\u0629 \u0628\u0639\u062F \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0627\u0644\u0639\u0634\u0631\u064A\u0629", index);
      while (isDigit(source[index])) index++;
    }
    if (source[index] === "e" || source[index] === "E") {
      index++;
      if (source[index] === "+" || source[index] === "-") index++;
      if (!isDigit(source[index])) fail13("syntax", "Digits required in exponent / \u0623\u0631\u0642\u0627\u0645 \u0645\u0637\u0644\u0648\u0628\u0629 \u0641\u064A \u0627\u0644\u0623\u0633", index);
      while (isDigit(source[index])) index++;
    }
  };
  const parseValue = (depth) => {
    skipWhitespace();
    countValue(depth);
    const start = index;
    const character = source[index];
    if (character === '"') {
      readString();
      return;
    }
    if (character === "{") {
      index++;
      skipWhitespace();
      if (source[index] === "}") {
        index++;
        return;
      }
      while (true) {
        skipWhitespace();
        if (source[index] !== '"') fail13("syntax", "Object keys must be strings / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0643\u0627\u0626\u0646 \u0646\u0635\u0648\u0635\u064B\u0627", index);
        readString();
        skipWhitespace();
        if (source[index] !== ":") fail13("syntax", "Expected colon / \u0627\u0644\u0646\u0642\u0637\u062A\u0627\u0646 \u0645\u0637\u0644\u0648\u0628\u062A\u0627\u0646", index);
        index++;
        parseValue(depth + 1);
        skipWhitespace();
        if (source[index] === "}") {
          index++;
          return;
        }
        if (source[index] !== ",") fail13("syntax", "Expected comma or closing brace / \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0623\u0648 \u0627\u0644\u0642\u0648\u0633 \u0627\u0644\u0645\u0637\u0644\u0648\u0628", index);
        index++;
      }
    }
    if (character === "[") {
      index++;
      skipWhitespace();
      if (source[index] === "]") {
        index++;
        return;
      }
      while (true) {
        parseValue(depth + 1);
        skipWhitespace();
        if (source[index] === "]") {
          index++;
          return;
        }
        if (source[index] !== ",") fail13("syntax", "Expected comma or closing bracket / \u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0623\u0648 \u0627\u0644\u0642\u0648\u0633 \u0627\u0644\u0645\u0637\u0644\u0648\u0628", index);
        index++;
      }
    }
    if (source.startsWith("true", index)) {
      index += 4;
      return;
    }
    if (source.startsWith("false", index)) {
      index += 5;
      return;
    }
    if (source.startsWith("null", index)) {
      index += 4;
      return;
    }
    if (character === "-" || isDigit(character)) {
      readNumber();
      return;
    }
    fail13("syntax", "Unexpected token / \u0631\u0645\u0632 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639", start);
  };
  try {
    parseValue(0);
    skipWhitespace();
    if (index !== source.length) fail13("syntax", "Trailing content after JSON value / \u0645\u062D\u062A\u0648\u0649 \u0632\u0627\u0626\u062F \u0628\u0639\u062F \u0642\u064A\u0645\u0629 JSON", index);
    return { valid: true, duplicateKeys };
  } catch (error5) {
    const failure = error5;
    return invalid(failure.code, failure.message, failure.at, failure.uncertainty);
  }
  function invalid(code, message, at, uncertainty) {
    const position = locationAt(source, Math.max(0, Math.min(at, source.length)));
    return { valid: false, duplicateKeys, diagnostic: { code, message, position: { ...position, precision: uncertainty ? "approximate" : "exact", ...uncertainty ? { uncertainty } : {} } } };
  }
}
function isJsonWhitespace(character) {
  return character === " " || character === "	" || character === "\n" || character === "\r";
}
function isDigit(character) {
  return character !== void 0 && character >= "0" && character <= "9";
}
function isDigitOneToNine(character) {
  return character !== void 0 && character >= "1" && character <= "9";
}
function locationAt(source, offset) {
  let line = 1;
  let column = 1;
  for (let i = 0; i < offset; i++) {
    if (source[i] === "\r") {
      if (source[i + 1] === "\n") i++;
      line++;
      column = 1;
    } else if (source[i] === "\n") {
      line++;
      column = 1;
    } else column++;
  }
  return { offset, line, column };
}

// client/src/lib/csv-chart.ts
var CSV_CHART_MAX_CHARACTERS = 1e6;
var CSV_CHART_MAX_RECORDS = 2e4;
var CSV_CHART_MAX_COLUMNS = 200;
var CSV_CHART_MAX_POINTS = 1e3;
var CSV_CHART_MAX_BINS = 20;
var CSV_CHART_MAX_ABSOLUTE_VALUE = Number.MAX_SAFE_INTEGER;
var CSV_CHART_MAX_SIGNIFICANT_DIGITS = 15;
var error4 = (en, ar) => {
  throw new Error(`${en} / ${ar}`);
};
var requireKind = (value) => {
  if (!["bar", "line", "scatter", "histogram", "pie"].includes(value)) error4("Choose a supported chart type", "\u0627\u062E\u062A\u0631 \u0646\u0648\u0639 \u0631\u0633\u0645 \u0645\u062F\u0639\u0648\u0645\u064B\u0627");
  return value;
};
var finiteNumber2 = (value) => {
  const text3 = value.trim();
  if (!text3 || !/^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))$/.test(text3)) return void 0;
  const digits = text3.replace(/^[+-]/, "").replace(".", "").replace(/^0+/, "");
  if (digits.length > CSV_CHART_MAX_SIGNIFICANT_DIGITS) return void 0;
  const number2 = Number(text3);
  if (!Number.isFinite(number2) || Math.abs(number2) > CSV_CHART_MAX_ABSOLUTE_VALUE) return void 0;
  if (number2 === 0 && /[1-9]/.test(text3)) return void 0;
  return number2;
};
var chartLimits = () => ({ maxCharacters: CSV_CHART_MAX_CHARACTERS, maxRecords: CSV_CHART_MAX_RECORDS, maxColumns: CSV_CHART_MAX_COLUMNS, maxPoints: CSV_CHART_MAX_POINTS, maxBins: CSV_CHART_MAX_BINS });
function buildCsvChartData(input) {
  if (typeof input.text !== "string" || input.text.length > CSV_CHART_MAX_CHARACTERS) error4("CSV exceeds 1,000,000 characters", "\u064A\u062A\u062C\u0627\u0648\u0632 CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  const kind = requireKind(input.chartType);
  let rows;
  try {
    rows = parseCsvDelimiter(input.text, input.delimiter);
  } catch (cause) {
    throw new Error(cause instanceof Error ? cause.message : "Malformed CSV / CSV \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  }
  if (!rows.length) error4("CSV must include a header row", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646");
  if (rows.length > CSV_CHART_MAX_RECORDS + 1) error4("CSV may contain at most 20,000 data records", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 20000 \u0633\u062C\u0644 \u0628\u064A\u0627\u0646\u0627\u062A");
  const headers = rows[0].map((header) => header.trim());
  if (!headers.length || headers.some((header) => !header)) error4("CSV headers must not be blank", "\u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u0641\u0627\u0631\u063A\u0629");
  const normalized = /* @__PURE__ */ new Set();
  for (const header of headers) {
    const key = header.toLocaleLowerCase("en-US");
    if (normalized.has(key)) error4("CSV headers must be unique, ignoring case", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u0641\u0631\u064A\u062F\u0629 \u0645\u0639 \u062A\u062C\u0627\u0647\u0644 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641");
    normalized.add(key);
  }
  if (headers.length > CSV_CHART_MAX_COLUMNS) error4("CSV may contain at most 200 columns", "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 200 \u0639\u0645\u0648\u062F");
  const findColumn = (name, label) => {
    const value = (name ?? "").trim();
    if (!value) error4(`${label} is required`, `${label} \u0645\u0637\u0644\u0648\u0628`);
    const index = headers.findIndex((header) => header.toLocaleLowerCase("en-US") === value.toLocaleLowerCase("en-US"));
    if (index < 0) error4(`${label} \u201C${value}\u201D was not found`, `\u0644\u0645 \u064A\u064F\u0639\u062B\u0631 \u0639\u0644\u0649 ${label} \xAB${value}\xBB`);
    return index;
  };
  const xIndex = findColumn(input.xColumn, kind === "histogram" ? "Value column" : "X/category column");
  const yIndex = kind === "histogram" ? xIndex : findColumn(input.yColumn, "Y/value column");
  const excluded = { missing: 0, nonNumeric: 0, malformed: 0, overPointLimit: 0 };
  const points = [];
  for (const row of rows.slice(1)) {
    if (row.length !== headers.length) {
      excluded.malformed++;
      continue;
    }
    const xRaw = row[xIndex] ?? "", yRaw = row[yIndex] ?? "";
    if (kind === "histogram") {
      const value2 = finiteNumber2(xRaw);
      if (value2 === void 0) {
        if (!xRaw.trim()) excluded.missing++;
        else excluded.nonNumeric++;
        continue;
      }
      if (points.length >= CSV_CHART_MAX_POINTS) {
        excluded.overPointLimit++;
        continue;
      }
      points.push({ name: String(value2), value: value2 });
      continue;
    }
    if (!xRaw.trim() || !yRaw.trim()) {
      excluded.missing++;
      continue;
    }
    const value = finiteNumber2(yRaw);
    if (value === void 0) {
      excluded.nonNumeric++;
      continue;
    }
    if (kind === "scatter") {
      const x = finiteNumber2(xRaw);
      if (x === void 0) {
        excluded.nonNumeric++;
        continue;
      }
      if (points.length >= CSV_CHART_MAX_POINTS) {
        excluded.overPointLimit++;
        continue;
      }
      points.push({ name: xRaw.trim(), x, value });
    } else {
      if (points.length >= CSV_CHART_MAX_POINTS) {
        excluded.overPointLimit++;
        continue;
      }
      points.push({ name: xRaw.trim(), value });
    }
  }
  if (!points.length) error4("No plottable rows remain after validation", "\u0644\u0645 \u062A\u0628\u0642\u064E \u0635\u0641\u0648\u0641 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0631\u0633\u0645 \u0628\u0639\u062F \u0627\u0644\u062A\u062D\u0642\u0642");
  if (kind === "pie") {
    if (points.some((point) => point.value < 0)) error4("Pie chart values cannot be negative", "\u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0642\u064A\u0645 \u0627\u0644\u0631\u0633\u0645 \u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0633\u0627\u0644\u0628\u0629");
    const total = points.reduce((sum, point) => sum + point.value, 0);
    if (!Number.isFinite(total) || total <= 0) error4("Pie chart values must have a finite total greater than zero", "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u062C\u0645\u0648\u0639 \u0642\u064A\u0645 \u0627\u0644\u0631\u0633\u0645 \u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0645\u062D\u062F\u0648\u062F\u064B\u0627 \u0648\u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631");
  }
  const finalPoints = kind === "histogram" ? makeHistogram(points.map((point) => point.value)) : points;
  return { kind, headers, points: finalPoints, excluded, limits: chartLimits() };
}
function makeHistogram(values) {
  const min = Math.min(...values), max = Math.max(...values);
  if (!Number.isFinite(min) || !Number.isFinite(max)) error4("Histogram values must be finite", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0642\u064A\u0645 \u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A \u0645\u062D\u062F\u0648\u062F\u0629");
  if (min === max) return [{ name: String(min), value: values.length }];
  const bins = Math.min(CSV_CHART_MAX_BINS, Math.max(2, Math.ceil(Math.sqrt(values.length))));
  const width = (max - min) / bins;
  if (!Number.isFinite(width) || width <= 0) error4("Histogram values cannot be represented with a positive finite bin width", "\u0644\u0627 \u064A\u0645\u0643\u0646 \u062A\u0645\u062B\u064A\u0644 \u0642\u064A\u0645 \u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A \u0628\u0639\u0631\u0636 \u0641\u0626\u0629 \u0645\u0648\u062C\u0628 \u0648\u0645\u062D\u062F\u0648\u062F");
  const boundaries = Array.from({ length: bins + 1 }, (_, index) => index === bins ? max : min + index * width);
  if (boundaries.some((boundary, index) => !Number.isFinite(boundary) || index > 0 && boundary <= boundaries[index - 1])) error4("Histogram boundaries are not distinguishable or are reversed", "\u062D\u062F\u0648\u062F \u0641\u0626\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A \u063A\u064A\u0631 \u0645\u062A\u0645\u064A\u0632\u0629 \u0628\u0645\u0627 \u064A\u0643\u0641\u064A \u0623\u0648 \u0645\u0639\u0643\u0648\u0633\u0629");
  const counts = Array.from({ length: bins }, () => 0);
  for (const value of values) {
    const index = Math.floor((value - min) / width);
    if (!Number.isInteger(index) || index < 0 || index > bins) error4("Histogram bin index is not representable", "\u0641\u0647\u0631\u0633 \u0641\u0626\u0629 \u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A \u063A\u064A\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0645\u062B\u064A\u0644");
    counts[Math.min(bins - 1, index)]++;
  }
  if (counts.some((count) => !Number.isSafeInteger(count)) || counts.reduce((sum, count) => sum + count, 0) !== values.length) error4("Histogram counts are invalid", "\u0623\u0639\u062F\u0627\u062F \u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
  return counts.map((value, index) => ({ name: `${format(boundaries[index])}\u2013${format(boundaries[index + 1])}`, value }));
}
var format = (value) => {
  if (!Number.isFinite(value)) error4("Histogram labels must be finite", "\u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u062A\u0633\u0645\u064A\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A \u0645\u062D\u062F\u0648\u062F\u0629");
  return String(value);
};
var csvChartDelimiterOptions = [
  { value: "comma", en: "Comma (,)", ar: "\u0641\u0627\u0635\u0644\u0629 (,)" },
  { value: "semicolon", en: "Semicolon (;)", ar: "\u0641\u0627\u0635\u0644\u0629 \u0645\u0646\u0642\u0648\u0637\u0629 (;)" },
  { value: "tab", en: "Tab", ar: "\u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u0648\u064A\u0628" },
  { value: "pipe", en: "Pipe (|)", ar: "\u062E\u0637 \u0639\u0645\u0648\u062F\u064A (|)" }
];

// client/src/lib/subtitle-format-converter.ts
var subtitleFormatLimits = Object.freeze({
  maxInputCharacters: 1e6,
  maxOutputCharacters: 1e6,
  maxCues: 1e4
});
function fail11(message) {
  throw new Error(message);
}
function normalizeInput(input, format2) {
  if (typeof input !== "string") return fail11(`${format2} input must be text / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0625\u062F\u062E\u0627\u0644 ${format2} \u0646\u0635\u064B\u0627`);
  if (input.length > subtitleFormatLimits.maxInputCharacters) return fail11(`${format2} input exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0625\u062F\u062E\u0627\u0644 ${format2} \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641`);
  return input.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}
function splitBlocks(input) {
  const blocks = [];
  let block = [];
  for (const line of input.split("\n")) {
    if (/^[\t ]*$/.test(line)) {
      if (block.length) blocks.push(block);
      block = [];
    } else {
      block.push(line);
    }
  }
  if (block.length) blocks.push(block);
  return blocks;
}
function parseTime(value, separator, format2) {
  const escaped = separator === "," ? "," : "\\.";
  const match = value.match(new RegExp(`^(?:(\\d{2,}):)?([0-5]\\d):([0-5]\\d)${escaped}(\\d{3})$`));
  if (!match) return fail11(`Invalid ${format2} timestamp ${JSON.stringify(value)} / \u062A\u0648\u0642\u064A\u062A ${format2} \u063A\u064A\u0631 \u0635\u0627\u0644\u062D ${JSON.stringify(value)}`);
  const hours = Number(match[1] ?? "0");
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);
  const milliseconds = Number(match[4]);
  const total = ((hours * 60 + minutes) * 60 + seconds) * 1e3 + milliseconds;
  if (!Number.isSafeInteger(hours) || !Number.isSafeInteger(total)) return fail11(`${format2} timestamp exceeds the supported range / \u064A\u062A\u062C\u0627\u0648\u0632 \u062A\u0648\u0642\u064A\u062A ${format2} \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062F\u0639\u0648\u0645`);
  return {
    normalized: `${String(hours).padStart(2, "0")}:${match[2]}:${match[3]}.${match[4]}`,
    milliseconds: total
  };
}
function parseTiming(line, format2) {
  const timing = format2 === "SRT" ? line.trim().match(/^(\S+)\s+-->\s+(\S+)$/) : line.trim().match(/^(\S+)\s+-->\s+(\S+)(?:[\t ]+(.+))?$/);
  if (!timing) return fail11(`Invalid ${format2} cue timing line / \u0633\u0637\u0631 \u062A\u0648\u0642\u064A\u062A \u0645\u0642\u0637\u0639 ${format2} \u063A\u064A\u0631 \u0635\u0627\u0644\u062D`);
  const separator = format2 === "SRT" ? "," : ".";
  const start = parseTime(timing[1], separator, format2);
  const end = parseTime(timing[2], separator, format2);
  if (end.milliseconds <= start.milliseconds) return fail11(`${format2} cue end must be later than its start / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u062A\u0648\u0642\u064A\u062A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0645\u0642\u0637\u0639 \u0644\u0627\u062D\u0642\u064B\u0627 \u0644\u0628\u062F\u0627\u064A\u062A\u0647`);
  return { start: start.normalized, end: end.normalized, settings: timing[3]?.trim() ?? "" };
}
function validateCueCount(count) {
  if (!count) fail11("At least one subtitle cue is required / \u064A\u062C\u0628 \u0625\u062F\u062E\u0627\u0644 \u0645\u0642\u0637\u0639 \u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");
  if (count > subtitleFormatLimits.maxCues) fail11("Subtitle files may contain at most 10,000 cues / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0645\u0644\u0641 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 10000 \u0645\u0642\u0637\u0639");
}
function checkOutput(output) {
  if (output.length > subtitleFormatLimits.maxOutputCharacters) fail11("Subtitle output exceeds 1,000,000 characters / \u064A\u062A\u062C\u0627\u0648\u0632 \u0646\u0627\u062A\u062C \u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  return output;
}
function convertSrtToVtt(input) {
  const source = normalizeInput(input, "SRT");
  const blocks = splitBlocks(source);
  validateCueCount(blocks.length);
  const seenNumbers = /* @__PURE__ */ new Set();
  const cues = blocks.map((block) => {
    if (block.length < 3 || !/^[1-9]\d*$/.test(block[0].trim())) fail11("Each SRT cue needs a unique positive number, timing line, and subtitle text / \u064A\u062D\u062A\u0627\u062C \u0643\u0644 \u0645\u0642\u0637\u0639 SRT \u0625\u0644\u0649 \u0631\u0642\u0645 \u0645\u0648\u062C\u0628 \u0641\u0631\u064A\u062F \u0648\u0633\u0637\u0631 \u062A\u0648\u0642\u064A\u062A \u0648\u0646\u0635 \u062A\u0631\u062C\u0645\u0629");
    const number2 = block[0].trim();
    if (seenNumbers.has(number2)) fail11(`Duplicate SRT cue number ${number2} / \u0631\u0642\u0645 \u0645\u0642\u0637\u0639 SRT \u0645\u0643\u0631\u0631 ${number2}`);
    seenNumbers.add(number2);
    const timing = parseTiming(block[1], "SRT");
    const text3 = block.slice(2).join("\n");
    if (!text3.trim()) fail11(`SRT cue ${number2} has no subtitle text / \u0644\u0627 \u064A\u062D\u062A\u0648\u064A \u0645\u0642\u0637\u0639 SRT ${number2} \u0639\u0644\u0649 \u0646\u0635 \u062A\u0631\u062C\u0645\u0629`);
    return { start: timing.start, end: timing.end, text: text3 };
  });
  const body = cues.map((cue) => `${cue.start} --> ${cue.end}
${cue.text}`).join("\n\n");
  return { text: checkOutput(`WEBVTT

${body}
`), cues: cues.length };
}
function convertVttToSrt(input) {
  const source = normalizeInput(input, "WebVTT");
  const blocks = splitBlocks(source);
  if (!blocks.length || !/^WEBVTT(?:[\t ].*)?$/.test(blocks[0][0])) fail11("WebVTT must begin with its WEBVTT header / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 WebVTT \u0628\u0639\u0646\u0648\u0627\u0646 WEBVTT");
  if (blocks[0].slice(1).some((line) => line.includes("-->"))) fail11("WebVTT header metadata must end before the first cue / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0646\u062A\u0647\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0639\u0646\u0648\u0627\u0646 WebVTT \u0642\u0628\u0644 \u0623\u0648\u0644 \u0645\u0642\u0637\u0639");
  const header = blocks.shift();
  if (blocks.some((block) => /^(?:NOTE(?:[\t ]|$)|STYLE$|REGION$)/.test(block[0]))) fail11("WebVTT NOTE, STYLE, and REGION blocks are not supported by SRT conversion / \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0625\u0644\u0649 SRT \u0643\u062A\u0644 NOTE \u0648STYLE \u0648REGION \u0641\u064A WebVTT");
  validateCueCount(blocks.length);
  let discardedSettings = 0;
  const cues = blocks.map((block) => {
    const timingIndex = block[0].includes("-->") ? 0 : 1;
    if (block.length <= timingIndex + 1) fail11("Each WebVTT cue needs a timing line and subtitle text / \u064A\u062D\u062A\u0627\u062C \u0643\u0644 \u0645\u0642\u0637\u0639 WebVTT \u0625\u0644\u0649 \u0633\u0637\u0631 \u062A\u0648\u0642\u064A\u062A \u0648\u0646\u0635 \u062A\u0631\u062C\u0645\u0629");
    const timing = parseTiming(block[timingIndex], "WebVTT");
    if (timing.settings) discardedSettings += 1;
    const text3 = block.slice(timingIndex + 1).join("\n");
    if (!text3.trim()) fail11("WebVTT cues must contain subtitle text / \u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0645\u0642\u0627\u0637\u0639 WebVTT \u0639\u0644\u0649 \u0646\u0635 \u062A\u0631\u062C\u0645\u0629");
    return { start: timing.start, end: timing.end, text: text3 };
  });
  const body = cues.map((cue, index) => `${index + 1}
${cue.start.replace(".", ",")} --> ${cue.end.replace(".", ",")}
${cue.text}`).join("\n\n");
  return { text: checkOutput(`${body}
`), cues: cues.length, discardedSettings, discardedHeaderLines: Math.max(0, header.length - 1) };
}

// client/src/lib/additional-tool-specs.ts
var P2 = (en, ar) => ({ en, ar });
var L = (en, ar = en) => P2(en, ar);
var submit = P2("Run locally", "\u062A\u0634\u063A\u064A\u0644 \u0645\u062D\u0644\u064A\u064B\u0627");
var local = P2("Processed locally in the browser; no data is uploaded.", "\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0644\u0627 \u064A\u062A\u0645 \u0631\u0641\u0639 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A.");
var f = (key, en, ar, type = "textarea", extra = {}) => ({ key, label: P2(en, ar), type, rows: type === "textarea" ? 6 : void 0, ...extra });
var select2 = (key, en, ar, options) => f(key, en, ar, "select", { options });
var text2 = (key = "text", en = "Text", ar = "\u0627\u0644\u0646\u0635", type = "textarea", extra = {}) => f(key, en, ar, type, extra);
var num = (key, en, ar) => f(key, en, ar, "number", { step: "any" });
var R = (en, value, ar = en, block = false) => ({ label: P2(en, ar), value, block });
var localizedRow = (enLabel, arLabel, value, language, block = false) => ({ ...R(enLabel, value[language], arLabel, block), localizedValue: value });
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
var JSON_NUMBER = Symbol("lossless JSON number");
function losslessNumber(raw2) {
  const match = raw2.match(/^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
  if (!match) throw new Error("Invalid JSON number / \u0631\u0642\u0645 JSON \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  const sign = match[1] ? -1 : 1, integer = match[2], fraction = match[3] ?? "", exponent = Number(match[4] ?? "0");
  if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > 1e6) throw new Error("JSON number exponent is too large / \u0623\u0633\u0651 \u0631\u0642\u0645 JSON \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627");
  const rawDigits = integer + fraction, leadingZeros = rawDigits.match(/^0*/)?.[0].length ?? 0;
  let digits = rawDigits.slice(leadingZeros).replace(/0+$/, "");
  if (!digits) digits = "0";
  return { [JSON_NUMBER]: true, raw: raw2, sign, digits, decimalPosition: integer.length + exponent - leadingZeros };
}
function parseLosslessJson(input) {
  let index = 0;
  const whitespace = () => {
    while (/[\x20\t\n\r]/.test(input[index] ?? "")) index++;
  };
  const fail13 = () => {
    throw new Error("Invalid JSON / JSON \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  };
  const value = (depth) => {
    whitespace();
    if (depth > 256) throw new Error("JSON nesting depth must not exceed 256 levels / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0639\u0645\u0642 JSON \u200F256 \u0645\u0633\u062A\u0648\u0649");
    const c = input[index];
    if (c === "{") {
      index++;
      const object = /* @__PURE__ */ Object.create(null), seen = /* @__PURE__ */ new Set();
      whitespace();
      if (input[index] === "}") {
        index++;
        return object;
      }
      while (true) {
        whitespace();
        if (input[index] !== '"') fail13();
        const start = index++;
        let escaped = false;
        while (index < input.length) {
          const ch = input[index++];
          if (escaped) {
            escaped = false;
            continue;
          }
          if (ch === "\\") {
            escaped = true;
            continue;
          }
          if (ch === '"') break;
        }
        if (input[index - 1] !== '"') fail13();
        let key = "";
        try {
          key = JSON.parse(input.slice(start, index));
        } catch {
          fail13();
        }
        if (key === void 0) fail13();
        if (seen.has(key)) throw new Error(`Duplicate JSON object key ${JSON.stringify(key)} / \u0645\u0641\u062A\u0627\u062D JSON \u0645\u0643\u0631\u0631 ${JSON.stringify(key)}`);
        seen.add(key);
        whitespace();
        if (input[index++] !== ":") fail13();
        object[key] = value(depth + 1);
        whitespace();
        if (input[index] === "}") {
          index++;
          return object;
        }
        if (input[index++] !== ",") fail13();
      }
    }
    if (c === "[") {
      index++;
      const array = [];
      whitespace();
      if (input[index] === "]") {
        index++;
        return array;
      }
      while (true) {
        array.push(value(depth + 1));
        whitespace();
        if (input[index] === "]") {
          index++;
          return array;
        }
        if (input[index++] !== ",") fail13();
      }
    }
    if (c === '"') {
      const start = index++;
      let escaped = false;
      while (index < input.length) {
        const ch = input[index++];
        if (escaped) {
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          escaped = true;
          continue;
        }
        if (ch === '"') break;
      }
      if (input[index - 1] !== '"') fail13();
      try {
        return JSON.parse(input.slice(start, index));
      } catch {
        fail13();
      }
    }
    if (input.startsWith("true", index)) {
      index += 4;
      return true;
    }
    if (input.startsWith("false", index)) {
      index += 5;
      return false;
    }
    if (input.startsWith("null", index)) {
      index += 4;
      return null;
    }
    const number2 = input.slice(index).match(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/)?.[0];
    if (number2) {
      index += number2.length;
      return losslessNumber(number2);
    }
    fail13();
  };
  const result = value(0);
  whitespace();
  if (index !== input.length) fail13();
  return result;
}
function sameLosslessJsonNumber(a, b) {
  return a.digits === "0" && b.digits === "0" || a.sign === b.sign && a.digits === b.digits && a.decimalPosition === b.decimalPosition;
}
function losslessJsonText(value) {
  if (value && value[JSON_NUMBER]) return value.raw;
  const serialized = JSON.stringify(value);
  return serialized === void 0 ? "undefined" : serialized;
}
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
function parseCsv2(s) {
  const rows = [];
  let row = [], cell = "", quoted = false, closed = false;
  const endRecord = () => {
    row.push(cell);
    rows.push(row);
    row = [];
    cell = "";
    closed = false;
  };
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
      continue;
    }
    if (closed) {
      if (c === ",") {
        row.push(cell);
        cell = "";
        closed = false;
        continue;
      }
      if (c === "\n") {
        endRecord();
        continue;
      }
      if (c === "\r") {
        if (s[i + 1] === "\n") i++;
        endRecord();
        continue;
      }
      throw new Error("Invalid CSV characters after quoted field / \u0645\u062D\u0627\u0631\u0641 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0628\u0639\u062F \u062D\u0642\u0644 CSV \u0645\u0642\u062A\u0628\u0633");
    }
    if (c === '"' && cell === "") {
      quoted = true;
      continue;
    }
    if (c === '"') throw new Error("Unexpected quote in CSV field / \u0627\u0642\u062A\u0628\u0627\u0633 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639 \u0641\u064A \u062D\u0642\u0644 CSV");
    if (c === ",") {
      row.push(cell);
      cell = "";
      continue;
    }
    if (c === "\n") {
      endRecord();
      continue;
    }
    if (c === "\r") {
      if (s[i + 1] === "\n") i++;
      endRecord();
      continue;
    }
    cell += c;
  }
  if (quoted) throw new Error("Unclosed CSV quote / \u0639\u0644\u0627\u0645\u0629 \u0627\u0642\u062A\u0628\u0627\u0633 CSV \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629");
  row.push(cell);
  if (row.length > 1 || row[0]) rows.push(row);
  return rows;
}
function parseBoundedCsv(value) {
  if (value.length > 1e6) throw new Error("CSV may not exceed 1,000,000 characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  let rows;
  try {
    rows = parseCsv2(value.replace(/^\uFEFF/, ""));
  } catch {
    throw new Error("Malformed CSV quoting or delimiter placement / \u0627\u0642\u062A\u0628\u0627\u0633\u0627\u062A CSV \u0623\u0648 \u0645\u0648\u0627\u0636\u0639 \u0627\u0644\u0641\u0648\u0627\u0635\u0644 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
  }
  if (rows.length > 20001 || rows.some((row) => row.length > 200)) throw new Error("CSV may contain at most 20,000 data records and 200 columns / \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 20000 \u0633\u062C\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0648200 \u0639\u0645\u0648\u062F");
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
  if (instance !== void 0 && !fn(instance)) return (fn.errors || []).map((error5) => ajvErrorMessage(error5, language)).join("\n");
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
function ajvErrorMessage(error5, language) {
  const path = error5.instancePath || "(root)", params = error5.params || {};
  if (language !== "ar") return `${path} ${error5.message}`;
  const typeNames = { string: "\u0646\u0635\u064B\u0627", number: "\u0631\u0642\u0645\u064B\u0627", integer: "\u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627", boolean: "\u0642\u064A\u0645\u0629 \u0645\u0646\u0637\u0642\u064A\u0629", object: "\u0643\u0627\u0626\u0646\u064B\u0627", array: "\u0645\u0635\u0641\u0648\u0641\u0629", null: "\u0642\u064A\u0645\u0629 null" };
  let message = "\u0644\u0627 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0642\u064A\u0645\u0629 \u0645\u062E\u0637\u0637 JSON";
  switch (error5.keyword) {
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
add("csv-chart", [
  text2("text", "CSV data", "\u0628\u064A\u0627\u0646\u0627\u062A CSV", "textarea", { max: 1e6 }),
  select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvChartDelimiterOptions.map((option) => ({ value: option.value, label: P2(option.en, option.ar) }))),
  select2("chartType", "Chart type", "\u0646\u0648\u0639 \u0627\u0644\u0631\u0633\u0645", [{ value: "bar", label: L("Bar", "\u0623\u0639\u0645\u062F\u0629") }, { value: "line", label: L("Line", "\u062E\u0637\u064A") }, { value: "scatter", label: L("Scatter", "\u0645\u0628\u0639\u062B\u0631") }, { value: "histogram", label: L("Histogram", "\u0645\u062F\u0631\u062C \u062A\u0643\u0631\u0627\u0631\u064A") }, { value: "pie", label: L("Pie", "\u062F\u0627\u0626\u0631\u064A") }]),
  text2("xColumn", "X / category column", "\u0639\u0645\u0648\u062F X / \u0627\u0644\u0641\u0626\u0629", "text"),
  text2("yColumn", "Y / value column", "\u0639\u0645\u0648\u062F Y / \u0627\u0644\u0642\u064A\u0645\u0629", "text")
], { text: "month,sales\nJan,12\nFeb,18\nMar,15", delimiter: "comma", chartType: "bar", xColumn: "month", yColumn: "sales" }, (v, language) => {
  const chart = buildCsvChartData({ text: req(v.text, "CSV"), delimiter: v.delimiter, chartType: v.chartType, xColumn: v.xColumn, yColumn: v.yColumn });
  const excluded = chart.excluded;
  const excludedText = language === "ar" ? `\u0627\u0644\u0641\u0627\u0631\u063A\u0629: ${excluded.missing}\u060C \u063A\u064A\u0631 \u0627\u0644\u0631\u0642\u0645\u064A\u0629: ${excluded.nonNumeric}\u060C \u0627\u0644\u0635\u0641\u0648\u0641 \u063A\u064A\u0631 \u0627\u0644\u0645\u0633\u062A\u0637\u064A\u0644\u0629: ${excluded.malformed}\u060C \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0632\u0629 \u0644\u062D\u062F \u0627\u0644\u0646\u0642\u0627\u0637: ${excluded.overPointLimit}` : `missing: ${excluded.missing}, non-numeric: ${excluded.nonNumeric}, malformed rows: ${excluded.malformed}, over point limit: ${excluded.overPointLimit}`;
  const countLabel = chart.kind === "histogram" ? R("Displayed bins", String(chart.points.length), "\u0627\u0644\u0641\u0626\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629") : R("Plottable points", String(chart.points.length), "\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0631\u0633\u0645");
  return out([countLabel, R("Excluded values", excludedText, "\u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u0633\u062A\u0628\u0639\u062F\u0629"), R("Columns", String(chart.headers.length), "\u0627\u0644\u0623\u0639\u0645\u062F\u0629")], P2("Strict CSV parsing is local. Limits: 1,000,000 characters, 20,000 data records, 200 columns, and 1,000 plotted points; histogram bins are capped at 20. Ragged rows are excluded and counted as malformed; missing cells are counted separately. Pie charts reject negative/non-positive totals, do not merge repeated categories, and are most readable with 2\u201320 categories. Charts are interactive but not exported.", "\u064A\u062A\u0645 \u062A\u062D\u0644\u064A\u0644 CSV \u0627\u0644\u0635\u0627\u0631\u0645 \u0645\u062D\u0644\u064A\u064B\u0627. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u064820000 \u0633\u062C\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0648200 \u0639\u0645\u0648\u062F \u06481000 \u0646\u0642\u0637\u0629\u061B \u0648\u064A\u064F\u062D\u062F \u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A \u0628\u064020 \u0641\u0626\u0629. \u062A\u064F\u0633\u062A\u0628\u0639\u062F \u0627\u0644\u0635\u0641\u0648\u0641 \u063A\u064A\u0631 \u0627\u0644\u0645\u0633\u062A\u0637\u064A\u0644\u0629 \u0648\u062A\u064F\u0639\u062F\u0651 \u0643\u0640 malformed\u060C \u0648\u062A\u064F\u0639\u062F\u0651 \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0646\u0627\u0642\u0635\u0629 \u0645\u0646\u0641\u0635\u0644\u0629. \u064A\u0631\u0641\u0636 \u0627\u0644\u0631\u0633\u0645 \u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0633\u0627\u0644\u0628\u0629 \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u063A\u064A\u0631 \u0627\u0644\u0645\u0648\u062C\u0628\u060C \u0648\u0644\u0627 \u064A\u062F\u0645\u062C \u0627\u0644\u0641\u0626\u0627\u062A \u0627\u0644\u0645\u062A\u0643\u0631\u0631\u0629\u060C \u0648\u062A\u0643\u0648\u0646 \u0642\u0631\u0627\u0621\u062A\u0647 \u0627\u0644\u0623\u0641\u0636\u0644 \u0645\u0639 2\u201320 \u0641\u0626\u0629. \u0627\u0644\u0631\u0633\u0648\u0645 \u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0644\u0643\u0646\u0647\u0627 \u0644\u0627 \u062A\u064F\u0635\u062F\u0651\u0631."));
});
add("csv-analyzer", [text2("text", "CSV data", "\u0628\u064A\u0627\u0646\u0627\u062A CSV", "textarea", { max: 1e6 })], { text: "name,age,active\nAda,36,true\nBen,,false\nCara,42,true" }, (v, language) => {
  const rows = parseBoundedCsv(req(v.text, "CSV"));
  if (!rows.length) throw new Error("CSV must include a header row / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646");
  const headers = rows[0].map((value) => value.trim()), normalizedHeaders = /* @__PURE__ */ new Set();
  for (const header of headers) {
    const normalized = header.toLocaleLowerCase("en-US");
    if (!normalized) throw new Error("CSV headers must not be blank / \u064A\u062C\u0628 \u0623\u0644\u0627 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u0641\u0627\u0631\u063A\u0629");
    if (normalizedHeaders.has(normalized)) throw new Error("CSV headers must be unique, ignoring case / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u0641\u0631\u064A\u062F\u0629 \u0645\u0639 \u062A\u062C\u0627\u0647\u0644 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641");
    normalizedHeaders.add(normalized);
  }
  const data = rows.slice(1), width = Math.max(headers.length, ...data.map((row) => row.length));
  const profileHeaders = [...headers];
  for (let i = headers.length; i < width; i++) {
    let candidate = `Extra column ${i - headers.length + 1}`, suffix = 2;
    while (normalizedHeaders.has(candidate.toLocaleLowerCase("en-US"))) candidate = `Extra column ${i - headers.length + 1} (${suffix++})`;
    normalizedHeaders.add(candidate.toLocaleLowerCase("en-US"));
    profileHeaders.push(candidate);
  }
  const ragged = data.map((row, index) => row.length === headers.length ? "" : `record ${index + 2}: expected ${headers.length}, found ${row.length}`).filter(Boolean);
  const resultRows = [R("Data records", String(data.length), "\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"), R("Columns", String(width), "\u0627\u0644\u0623\u0639\u0645\u062F\u0629"), R("Ragged records", String(ragged.length), "\u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0630\u0627\u062A \u0639\u062F\u062F \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u063A\u064A\u0631 \u0627\u0644\u0645\u062A\u0633\u0627\u0648\u064A")];
  if (ragged.length) resultRows.push(R("Record widths", ragged.slice(0, 100).join("\n") + (ragged.length > 100 ? "\n\u2026" : ""), "\u0623\u0637\u0648\u0627\u0644 \u0627\u0644\u0633\u062C\u0644\u0627\u062A", true));
  const labels = language === "ar" ? { type: "\u0627\u0644\u0646\u0648\u0639", nonempty: "\u063A\u064A\u0631 \u0627\u0644\u0641\u0627\u0631\u063A", missing: "\u0627\u0644\u0641\u0627\u0631\u063A", unique: "\u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0641\u0631\u064A\u062F\u0629", minimum: "\u0627\u0644\u0623\u062F\u0646\u0649", maximum: "\u0627\u0644\u0623\u0639\u0644\u0649", mean: "\u0627\u0644\u0645\u062A\u0648\u0633\u0637", median: "\u0627\u0644\u0648\u0633\u064A\u0637", common: "\u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0623\u0643\u062B\u0631 \u0634\u064A\u0648\u0639\u064B\u0627" } : { type: "Type", nonempty: "Non-empty", missing: "Missing", unique: "Unique values", minimum: "Minimum", maximum: "Maximum", mean: "Mean", median: "Median", common: "Common values" };
  const typeNames = language === "ar" ? { number: "\u0631\u0642\u0645\u064A", boolean: "\u0645\u0646\u0637\u0642\u064A", text: "\u0646\u0635\u064A", mixed: "\u0645\u062E\u062A\u0644\u0637", empty: "\u0641\u0627\u0631\u063A" } : { number: "number", boolean: "boolean", text: "text", mixed: "mixed", empty: "empty" };
  const numericPattern = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
  const numericRisk = (raw2) => {
    const value = raw2.trim(), match = value.match(/^[+-]?(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i);
    if (!match) return true;
    const significant = `${match[1]}${match[2] ?? ""}`.replace(/^0+/, "").replace(/0+$/, "");
    const integer = !match[2] && !match[3];
    return !Number.isFinite(Number(value)) || integer && !Number.isSafeInteger(Number(value)) || significant.length > 15;
  };
  for (let column = 0; column < width; column++) {
    const values = data.map((row) => row[column] ?? ""), nonempty = values.filter((value) => value.trim() !== ""), risks = nonempty.some(numericRisk), types = new Set(nonempty.map((value) => numericPattern.test(value.trim()) ? "number" : /^(true|false)$/i.test(value.trim()) ? "boolean" : "text"));
    const kind = types.size === 0 ? "empty" : types.size === 1 ? [...types][0] : "mixed", type = typeNames[kind];
    const detail = [`${labels.type}: ${type}`, `${labels.nonempty}: ${nonempty.length}`, `${labels.missing}: ${values.length - nonempty.length}`, `${labels.unique}: ${new Set(nonempty).size}`];
    if (kind === "number") {
      if (risks) detail.push(language === "ar" ? "\u062A\u062D\u0630\u064A\u0631 \u0627\u0644\u062F\u0642\u0629: \u062A\u062A\u062C\u0627\u0648\u0632 \u0628\u0639\u0636 \u0627\u0644\u062E\u0627\u0646\u0627\u062A 15 \u0631\u0642\u0645\u064B\u0627 \u0645\u0647\u0645\u064B\u0627 \u0623\u0648 \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0622\u0645\u0646\u064B\u0627\u061B \u0623\u064F\u0648\u0642\u0641\u062A \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0644\u062A\u062C\u0646\u0628 \u0623\u0631\u0642\u0627\u0645 \u0645\u0636\u0644\u0644\u0629 / Precision warning: some cells exceed 15 significant digits or the safe-integer range; statistics are withheld to avoid misleading values." : "Precision warning: some cells exceed 15 significant digits or the safe-integer range; statistics are withheld to avoid misleading values.");
      else {
        const nums = nonempty.map((value) => Number(value.trim())).sort((a, b) => a - b), middle = Math.floor(nums.length / 2), median = nums.length % 2 ? nums[middle] : nums[middle - 1] / 2 + nums[middle] / 2, display = (value) => Number(value.toPrecision(8)).toString();
        detail.push(`${labels.minimum}: ${display(nums[0])}`, `${labels.maximum}: ${display(nums[nums.length - 1])}`, `${labels.mean}: ${display(stableMean(nums))}`, `${labels.median}: ${display(median)}`);
      }
    } else if (kind === "text" || kind === "mixed") {
      const frequencies = /* @__PURE__ */ new Map();
      for (const value of nonempty) frequencies.set(value, (frequencies.get(value) || 0) + 1);
      const common = [...frequencies].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5).map(([value, count]) => `${JSON.stringify(value)} (${count})`);
      if (common.length) detail.push(`${labels.common}: ${common.join(", ")}`);
    }
    resultRows.push(R(`Column: ${profileHeaders[column]}`, detail.join("\n"), `\u0627\u0644\u0639\u0645\u0648\u062F: ${profileHeaders[column]}`, true));
  }
  return out(resultRows, P2("Type detection is heuristic. Ragged records are included and reported; extra cells are profiled as extra columns. Record numbers count CSV records, not physical lines.", "\u0627\u0633\u062A\u0646\u062A\u0627\u062C \u0627\u0644\u0623\u0646\u0648\u0627\u0639 \u062A\u0642\u0631\u064A\u0628\u064A. \u062A\u064F\u0636\u0645\u0651\u0646 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0645\u062A\u0633\u0627\u0648\u064A\u0629 \u0648\u064A\u064F\u0634\u0627\u0631 \u0625\u0644\u064A\u0647\u0627\u061B \u0648\u062A\u0638\u0647\u0631 \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0632\u0627\u0626\u062F\u0629 \u0643\u0623\u0639\u0645\u062F\u0629 \u0625\u0636\u0627\u0641\u064A\u0629. \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0644\u064A\u0633\u062A \u0623\u0631\u0642\u0627\u0645 \u0623\u0633\u0637\u0631 \u0641\u0639\u0644\u064A\u0629 \u0639\u0646\u062F \u0648\u062C\u0648\u062F \u0623\u0633\u0637\u0631 \u0645\u0642\u062A\u0628\u0633\u0629 \u0645\u062A\u0639\u062F\u062F\u0629."));
});
add("csv-validator", [text2("text", "CSV data", "\u0628\u064A\u0627\u0646\u0627\u062A CSV", "textarea", { max: 1e6 })], { text: "name,code\nAda,A1\nBen,B2" }, (v) => {
  const rows = parseBoundedCsv(req(v.text, "CSV"));
  if (!rows.length) throw new Error("CSV must include a header row / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0635\u0641 \u0639\u0646\u0627\u0648\u064A\u0646");
  const issues = [], headerNames = /* @__PURE__ */ new Map();
  let issueCount = 0;
  const addIssue = (issue) => {
    issueCount++;
    if (issues.length < 100) issues.push(issue);
  };
  rows[0].forEach((value, index) => {
    const name = value.trim(), record = index + 1;
    if (!name) addIssue(`record 1, column ${record}: blank header / \u0639\u0646\u0648\u0627\u0646 \u0641\u0627\u0631\u063A`);
    else {
      const key = name.toLocaleLowerCase("en-US"), first = headerNames.get(key);
      if (first !== void 0) addIssue(`record 1: duplicate header ${JSON.stringify(name)} in columns ${first} and ${record} / \u0639\u0646\u0648\u0627\u0646 \u0645\u0643\u0631\u0631`);
      else headerNames.set(key, record);
    }
  });
  const firstRecordByValue = /* @__PURE__ */ new Map();
  rows.slice(1).forEach((row, index) => {
    const record = index + 2;
    if (row.length !== rows[0].length) addIssue(`record ${record}: expected ${rows[0].length} cells, found ${row.length} / \u0639\u062F\u062F \u062E\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0637\u0627\u0628\u0642`);
    const serialized = JSON.stringify(row), first = firstRecordByValue.get(serialized);
    if (first !== void 0) addIssue(`record ${record}: duplicate of record ${first} / \u0633\u062C\u0644 \u0645\u0643\u0631\u0631`);
    else firstRecordByValue.set(serialized, record);
  });
  const status = issueCount ? `${issueCount} issue${issueCount === 1 ? "" : "s"} found / ${issueCount} \u0645\u0634\u0643\u0644\u0629` : "Valid / \u0633\u0644\u064A\u0645";
  const findings = issues.join("\n") || "No issues / \u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0634\u0643\u0644\u0627\u062A";
  return out([R("Validation", status, "\u0627\u0644\u062A\u062D\u0642\u0642"), R("Data records", String(rows.length - 1), "\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"), R("Findings", findings + (issueCount > issues.length ? `
\u2026 ${issueCount - issues.length} more / \u0648\u0645\u0634\u0643\u0644\u0627\u062A \u0623\u062E\u0631\u0649` : ""), "\u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A", true)], P2("Duplicate headers are compared without regard to letter case. Duplicate records are exact row matches. At most 100 findings are displayed; record numbers refer to CSV records.", "\u062A\u064F\u0642\u0627\u0631\u0646 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u062F\u0648\u0646 \u0627\u0639\u062A\u0628\u0627\u0631 \u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641\u060C \u0648\u062A\u064F\u0637\u0627\u0628\u0642 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u062D\u0631\u0641\u064A\u064B\u0627. \u064A\u064F\u0639\u0631\u0636 \u062D\u062A\u0649 100 \u062A\u0646\u0628\u064A\u0647\u061B \u0648\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0644\u064A\u0633\u062A \u0623\u0631\u0642\u0627\u0645 \u0623\u0633\u0637\u0631 \u0641\u0639\u0644\u064A\u0629 \u0639\u0646\u062F \u0648\u062C\u0648\u062F \u0623\u0633\u0637\u0631 \u0645\u0642\u062A\u0628\u0633\u0629 \u0645\u062A\u0639\u062F\u062F\u0629."));
});
add("json-diff", [text2("baseline", "Original JSON", "JSON \u0627\u0644\u0623\u0635\u0644\u064A", "textarea", { rows: 8, max: 25e4 }), text2("revised", "Updated JSON", "JSON \u0627\u0644\u0645\u062D\u062F\u0651\u062B", "textarea", { rows: 8, max: 25e4 })], { baseline: '{"user":{"name":"Ada","roles":["admin"]}}', revised: '{"user":{"roles":["editor"],"name":"Ada"}}' }, (v) => {
  const baselineRaw = req(v.baseline, "baseline JSON"), revisedRaw = req(v.revised, "revised JSON");
  if (baselineRaw.length > 25e4 || revisedRaw.length > 25e4) throw new Error("Each JSON document may not exceed 250,000 characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0643\u0644 \u0645\u0633\u062A\u0646\u062F JSON \u200F250000 \u0645\u062D\u0631\u0641");
  const baseline = parseLosslessJson(baselineRaw), revised = parseLosslessJson(revisedRaw), counts = { added: 0, removed: 0, changed: 0 }, changes = [];
  let visited = 0;
  const tick = () => {
    if (++visited > 5e4) throw new Error("JSON comparison is limited to 50,000 inspected values / \u0645\u0642\u0627\u0631\u0646\u0629 JSON \u0645\u062D\u062F\u0648\u062F\u0629 \u0628\u064050000 \u0642\u064A\u0645\u0629 \u0645\u0641\u062D\u0648\u0635\u0629");
  };
  const short = (value) => {
    const serialized = losslessJsonText(value);
    return serialized.length > 180 ? `${serialized.slice(0, 177)}...` : serialized;
  };
  const record = (kind, path, before, after) => {
    tick();
    counts[kind]++;
    if (changes.length >= 500) return;
    const pointer = path || "/", message = kind === "added" ? `+ ${pointer}: ${short(after)}` : kind === "removed" ? `- ${pointer}: ${short(before)}` : `~ ${pointer}: ${short(before)} \u2192 ${short(after)}`;
    changes.push(message);
  };
  const visit = (before, after, path, depth) => {
    tick();
    if (depth > 256) throw new Error("JSON nesting depth must not exceed 256 levels / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0639\u0645\u0642 JSON \u200F256 \u0645\u0633\u062A\u0648\u0649");
    if (Array.isArray(before) || Array.isArray(after)) {
      if (!Array.isArray(before) || !Array.isArray(after)) {
        record("changed", path, before, after);
        return;
      }
      const length = Math.max(before.length, after.length);
      for (let index = 0; index < length; index++) {
        const child = `${path}/${index}`;
        if (index >= before.length) record("added", child, void 0, after[index]);
        else if (index >= after.length) record("removed", child, before[index], void 0);
        else visit(before[index], after[index], child, depth + 1);
      }
      return;
    }
    const beforeObject = before !== null && typeof before === "object", afterObject = after !== null && typeof after === "object";
    if (before && after && before[JSON_NUMBER] && after[JSON_NUMBER]) {
      if (!sameLosslessJsonNumber(before, after)) record("changed", path, before, after);
      return;
    }
    if (before && before[JSON_NUMBER] || after && after[JSON_NUMBER]) {
      if (!(before && after && before[JSON_NUMBER] && after[JSON_NUMBER]) || !sameLosslessJsonNumber(before, after)) record("changed", path, before, after);
      return;
    }
    if (beforeObject || afterObject) {
      if (!beforeObject || !afterObject) {
        record("changed", path, before, after);
        return;
      }
      const keys = [.../* @__PURE__ */ new Set([...Object.keys(before), ...Object.keys(after)])].sort();
      for (const key of keys) {
        const child = `${path}/${key.replace(/~/g, "~0").replace(/\//g, "~1")}`;
        if (!hasOwn(before, key)) record("added", child, void 0, after[key]);
        else if (!hasOwn(after, key)) record("removed", child, before[key], void 0);
        else visit(before[key], after[key], child, depth + 1);
      }
      return;
    }
    if (!Object.is(before, after)) record("changed", path, before, after);
  };
  visit(baseline, revised, "", 0);
  const total = counts.added + counts.removed + counts.changed, summary = `Added: ${counts.added}; removed: ${counts.removed}; changed: ${counts.changed}`;
  return out([R("Change summary", summary, "\u0645\u0644\u062E\u0635 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A"), R("Changed paths", changes.join("\n") || (total === 0 ? "No differences / \u0644\u0627 \u062A\u0648\u062C\u062F \u0641\u0631\u0648\u0642" : ""), "\u0645\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u063A\u064A\u064A\u0631", true)], P2("Object key order is ignored; array positions are significant. Values are compared locally. The first 500 changes are shown.", "\u064A\u064F\u062A\u062C\u0627\u0647\u0644 \u062A\u0631\u062A\u064A\u0628 \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062A \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0627\u062A. \u062A\u062A\u0645 \u0627\u0644\u0645\u0642\u0627\u0631\u0646\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u064A\u064F\u0639\u0631\u0636 \u0623\u0648\u0644 500 \u062A\u063A\u064A\u064A\u0631."));
});
add("json-sort-keys", [text2("text", "JSON", "JSON", "textarea", { rows: 8, max: 25e4 })], { text: '{"z":1,"a":{"b":2,"a":3}}' }, (v) => out([R("Sorted JSON", sortJsonKeys(req(v.text, "JSON")), "JSON \u0628\u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0631\u062A\u0628\u0629", true)], P2("Keys are sorted by UTF-16 code units, including within arrays; array order and number spellings are preserved. Duplicate object keys are rejected.", "\u062A\u064F\u0631\u062A\u0628 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u062D\u0633\u0628 \u0648\u062D\u062F\u0627\u062A UTF-16\u060C \u062D\u062A\u0649 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0627\u062A\u061B \u0648\u064A\u064F\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0627\u062A \u0648\u0635\u064A\u063A\u0629 \u0627\u0644\u0623\u0631\u0642\u0627\u0645. \u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0643\u0631\u0631\u0629.")));
add("json-minifier", [text2("text", "JSON (up to 250,000 characters)", "JSON (\u062D\u062A\u0649 250000 \u0645\u062D\u0631\u0641)", "textarea", { rows: 8, max: 25e4 })], { text: '{ "big": 9007199254740993, "message": "hello world" }' }, (v) => out([R("Minified JSON", minifyJson(v.text ?? ""), "JSON \u0627\u0644\u0645\u0636\u063A\u0648\u0637", true)], P2("Removes JSON whitespace outside strings without rewriting numbers, strings, or key order. Duplicate keys are preserved; comments are rejected. Limits: 250,000 characters, 256 nesting levels and 50,000 values.", "\u064A\u0632\u064A\u0644 \u0645\u0633\u0627\u0641\u0627\u062A JSON \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0635\u0648\u0635 \u062F\u0648\u0646 \u0625\u0639\u0627\u062F\u0629 \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0623\u0648 \u0627\u0644\u0646\u0635\u0648\u0635 \u0623\u0648 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D. \u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u0648\u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: 250000 \u0645\u062D\u0631\u0641 \u0648256 \u0645\u0633\u062A\u0648\u0649 \u062A\u062F\u0627\u062E\u0644 \u064850000 \u0642\u064A\u0645\u0629.")));
add("markdown-link-extractor", [text2("text", "Markdown (up to 1,000,000 characters)", "Markdown (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { rows: 8, max: 1e6 })], { text: "[Example](https://example.com)\n![Logo](https://example.com/logo.png)" }, (v) => {
  const result = extractMarkdownLinks(v.text ?? "");
  return out([R("Links and images (JSON)", JSON.stringify(result.links, null, 2), "\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0635\u0648\u0631 (JSON)", true), R("Extracted links and images", String(result.links.length), "\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C\u0629"), R("Reference definitions", String(result.referenceCount), "\u062A\u0639\u0631\u064A\u0641\u0627\u062A \u0627\u0644\u0645\u0631\u0627\u062C\u0639")], P2("Extracts a practical subset of inline and reference links and images, excluding code spans and fences. It is not a complete CommonMark parser: HTML links, autolinks and some nested syntax are unsupported. Limits: 1,000,000 input characters, 10,000 links, bounded output and processing work.", "\u064A\u0633\u062A\u062E\u0631\u062C \u0645\u062C\u0645\u0648\u0639\u0629 \u0639\u0645\u0644\u064A\u0629 \u0645\u0646 \u0631\u0648\u0627\u0628\u0637 \u0648\u0635\u0648\u0631 Markdown \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 \u0648\u0627\u0644\u0645\u0631\u062C\u0639\u064A\u0629 \u0648\u064A\u062A\u062C\u0627\u0647\u0644 \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0643\u0648\u062F. \u0644\u064A\u0633 \u0645\u062D\u0644\u0644 CommonMark \u0643\u0627\u0645\u0644\u064B\u0627: \u0631\u0648\u0627\u0628\u0637 HTML \u0648\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0648\u0628\u0639\u0636 \u0627\u0644\u062A\u0631\u0627\u0643\u064A\u0628 \u0627\u0644\u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064810000 \u0631\u0627\u0628\u0637 \u0648\u062D\u062F\u0648\u062F \u0644\u062D\u062C\u0645 \u0627\u0644\u0646\u0627\u062A\u062C \u0648\u062C\u0647\u062F \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629."));
});
var aiIds = ["prompt-template-builder", "system-prompt-builder", "prompt-variable-checker", "prompt-diff", "prompt-linter", "prompt-token-estimator", "context-window-planner", "llm-cost-estimator", "chat-payload-builder", "tool-schema-builder", "tool-call-payload-builder", "json-schema-validator", "json-schema-generator", "jsonl-dataset-validator", "fine-tune-jsonl-builder", "rag-chunking-tool", "embedding-similarity", "transcript-to-chat-json", "batch-prompt-splitter", "retrieval-context-builder", "eval-dataset-builder", "eval-rubric-builder", "agent-workflow-builder", "mcp-config-builder", "openapi-endpoint-explorer", "api-request-builder", "response-json-extractor", "secret-redactor", "model-output-comparator", "tool-schema-validator", "prompt-dataset-cleaner", "agent-task-decomposer", "json-schema-to-typescript"];
var areaOptions = [{ value: "square-meter", label: L("Square metre (m\xB2)", "\u0645\u062A\u0631 \u0645\u0631\u0628\u0639 (\u0645\xB2)") }, { value: "square-kilometer", label: L("Square kilometre (km\xB2)", "\u0643\u064A\u0644\u0648\u0645\u062A\u0631 \u0645\u0631\u0628\u0639 (\u0643\u0645\xB2)") }, { value: "square-centimeter", label: L("Square centimetre (cm\xB2)", "\u0633\u0646\u062A\u064A\u0645\u062A\u0631 \u0645\u0631\u0628\u0639 (\u0633\u0645\xB2)") }, { value: "hectare", label: L("Hectare", "\u0647\u0643\u062A\u0627\u0631") }, { value: "acre", label: L("International acre", "\u0623\u0643\u0631 \u062F\u0648\u0644\u064A") }, { value: "square-foot", label: L("Square foot (ft\xB2)", "\u0642\u062F\u0645 \u0645\u0631\u0628\u0639") }, { value: "square-mile", label: L("Square mile (mi\xB2)", "\u0645\u064A\u0644 \u0645\u0631\u0628\u0639") }];
add("area-converter", [text2("value", "Area value", "\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0633\u0627\u062D\u0629", "text"), select2("from", "From unit", "\u0645\u0646 \u0648\u062D\u062F\u0629", areaOptions), select2("to", "To unit", "\u0625\u0644\u0649 \u0648\u062D\u062F\u0629", areaOptions)], { value: "1", from: "hectare", to: "square-meter" }, (v) => out([R("Converted area", String(convertArea(v.value ?? "", v.from, v.to)), "\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0628\u0639\u062F \u0627\u0644\u062A\u062D\u0648\u064A\u0644")], P2("Uses JavaScript floating-point arithmetic, so rounding may occur. Acre means the international acre, not the Egyptian feddan. Very large or small values outside the supported numeric range are rejected.", "\u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0645\u0629 \u0641\u064A JavaScript \u0648\u0642\u062F \u064A\u062D\u062F\u062B \u062A\u0642\u0631\u064A\u0628. \u0627\u0644\u0623\u0643\u0631 \u0647\u0646\u0627 \u0647\u0648 \u0627\u0644\u0623\u0643\u0631 \u0627\u0644\u062F\u0648\u0644\u064A \u0648\u0644\u064A\u0633 \u0627\u0644\u0641\u062F\u0627\u0646 \u0627\u0644\u0645\u0635\u0631\u064A. \u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0643\u0628\u064A\u0631\u0629 \u0623\u0648 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u062F\u0639\u0648\u0645.")));
add("url-cleaner", [text2("text", "HTTP(S) URL (up to 8,192 characters)", "\u0631\u0627\u0628\u0637 HTTP(S) (\u062D\u062A\u0649 8192 \u0645\u062D\u0631\u0641\u064B\u0627)", "text", { max: 8192 })], { text: "https://example.com/page?utm_source=newsletter&id=12&fbclid=abc" }, (v) => out([R("Cleaned URL", cleanUrl(v.text ?? ""), "\u0627\u0644\u0631\u0627\u0628\u0637 \u0628\u0639\u062F \u0627\u0644\u062A\u0646\u0638\u064A\u0641", true)], P2("Removes utm_*, fbclid and gclid only; other query fields retain their order and spelling. Removing a parameter may affect signed links or site functionality: check the result before sharing. Limit: 8,192 characters.", "\u064A\u062D\u0630\u0641 utm_* \u0648fbclid \u0648gclid \u0641\u0642\u0637 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0648\u0635\u064A\u0627\u063A\u0629 \u0628\u0642\u064A\u0629 \u0627\u0644\u0645\u0639\u0627\u0645\u0644\u0627\u062A. \u0642\u062F \u064A\u0624\u062B\u0631 \u062D\u0630\u0641 \u0627\u0644\u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0639\u0644\u0649 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0645\u0648\u0642\u0651\u0639\u0629 \u0623\u0648 \u0639\u0645\u0644 \u0627\u0644\u0645\u0648\u0642\u0639\u061B \u0627\u0641\u062D\u0635 \u0627\u0644\u0646\u0627\u062A\u062C \u0642\u0628\u0644 \u0645\u0634\u0627\u0631\u0643\u062A\u0647. \u0627\u0644\u062D\u062F: 8192 \u0645\u062D\u0631\u0641\u064B\u0627.")));
add("ascii-code-converter", [text2("text", "ASCII text or decimal codes", "\u0646\u0635 ASCII \u0623\u0648 \u0623\u0643\u0648\u0627\u062F \u0639\u0634\u0631\u064A\u0629", "textarea", { max: 4e5 }), select2("mode", "Conversion", "\u0627\u0644\u062A\u062D\u0648\u064A\u0644", [{ value: "encode", label: L("Text to decimal ASCII", "\u0627\u0644\u0646\u0635 \u0625\u0644\u0649 \u0623\u0643\u0648\u0627\u062F ASCII \u0627\u0644\u0639\u0634\u0631\u064A\u0629") }, { value: "decode", label: L("Decimal ASCII to text", "\u0623\u0643\u0648\u0627\u062F ASCII \u0627\u0644\u0639\u0634\u0631\u064A\u0629 \u0625\u0644\u0649 \u0646\u0635") }])], { text: "Hello", mode: "encode" }, (v) => {
  if (v.mode !== "encode" && v.mode !== "decode") throw new Error("Choose encode or decode / \u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0623\u0648 \u0627\u0644\u0639\u0643\u0633");
  const result = v.mode === "encode" ? asciiCodesToDecimal(textToAsciiCodes(v.text ?? "")) : decimalCodesToText(v.text ?? "");
  return out([R("Result", result, "\u0627\u0644\u0646\u062A\u064A\u062C\u0629", true)], P2("Strict ASCII only (0\u2013127), not UTF-8 or general Unicode. Decimal codes may be separated by spaces or commas. Limits: 100,000 characters or codes; decimal input up to 400,000 characters.", "ASCII \u0641\u0642\u0637 \u0645\u0646 0 \u0625\u0644\u0649 127\u060C \u0648\u0644\u064A\u0633 UTF-8 \u0623\u0648 Unicode \u0627\u0644\u0639\u0627\u0645. \u062A\u064F\u0641\u0635\u0644 \u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0639\u0634\u0631\u064A\u0629 \u0628\u0645\u0633\u0627\u0641\u0627\u062A \u0623\u0648 \u0641\u0648\u0627\u0635\u0644. \u0627\u0644\u062D\u062F\u0648\u062F: 100000 \u0645\u062D\u0631\u0641 \u0623\u0648 \u0643\u0648\u062F\u060C \u0648\u0625\u062F\u062E\u0627\u0644 \u0639\u0634\u0631\u064A \u062D\u062A\u0649 400000 \u0645\u062D\u0631\u0641."));
});
var cssLengthUnits = [{ value: "px", label: L("Pixels (px)") }, { value: "rem", label: L("Root em (rem)") }, { value: "em", label: L("Context em (em)") }];
add("css-relative-unit-converter", [text2("value", "Length value", "\u0642\u064A\u0645\u0629 \u0627\u0644\u0637\u0648\u0644", "text"), select2("from", "From", "\u0645\u0646", cssLengthUnits), select2("to", "To", "\u0625\u0644\u0649", cssLengthUnits), text2("rootFontSize", "Root font size in px", "\u062D\u062C\u0645 \u062E\u0637 \u0627\u0644\u062C\u0630\u0631 \u0628\u0627\u0644\u0628\u0643\u0633\u0644", "text"), text2("contextFontSize", "Context font size in px", "\u062D\u062C\u0645 \u062E\u0637 \u0627\u0644\u0633\u064A\u0627\u0642 \u0628\u0627\u0644\u0628\u0643\u0633\u0644", "text")], { value: "32", from: "px", to: "rem", rootFontSize: "16", contextFontSize: "16" }, (v) => out([R("Converted length", String(convertCssRelativeUnit(v.value ?? "", v.from, v.to, { rootFontSize: v.rootFontSize ?? "", contextFontSize: v.contextFontSize ?? "" })), "\u0627\u0644\u0637\u0648\u0644 \u0628\u0639\u062F \u0627\u0644\u062A\u062D\u0648\u064A\u0644")], P2("rem uses the root font size; em uses the supplied context font size. Non-negative lengths only. JavaScript floating-point arithmetic may round results.", "\u062A\u0639\u062A\u0645\u062F rem \u0639\u0644\u0649 \u062D\u062C\u0645 \u062E\u0637 \u0627\u0644\u062C\u0630\u0631 \u0648em \u0639\u0644\u0649 \u062D\u062C\u0645 \u062E\u0637 \u0627\u0644\u0633\u064A\u0627\u0642 \u0627\u0644\u0645\u062F\u062E\u0644. \u0627\u0644\u0623\u0637\u0648\u0627\u0644 \u063A\u064A\u0631 \u0627\u0644\u0633\u0627\u0644\u0628\u0629 \u0641\u0642\u0637. \u0642\u062F \u062A\u062A\u0623\u062B\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0628\u062A\u0642\u0631\u064A\u0628 \u0623\u0631\u0642\u0627\u0645 JavaScript.")));
add("fuel-cost-calculator", [text2("distanceKm", "Distance (km)", "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 (\u0643\u0645)", "text"), text2("consumption", "Consumption (litres per 100 km)", "\u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643 (\u0644\u062A\u0631 \u0644\u0643\u0644 100 \u0643\u0645)", "text"), text2("price", "Price per litre", "\u0633\u0639\u0631 \u0627\u0644\u0644\u062A\u0631", "text")], { distanceKm: "500", consumption: "7.2", price: "1.85" }, (v) => {
  const result = calculateFuelCost({ distanceKm: v.distanceKm ?? "", consumptionLitersPer100Km: v.consumption ?? "", pricePerLiter: v.price ?? "" }), display = (value) => String(Number(value.toPrecision(15)));
  return out([R("Estimated fuel (litres)", display(result.fuelLiters), "\u0627\u0644\u0648\u0642\u0648\u062F \u0627\u0644\u0645\u0642\u062F\u0651\u0631 (\u0644\u062A\u0631)"), R("Estimated total cost", display(result.totalCost), "\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A\u0629 \u0627\u0644\u0645\u0642\u062F\u0651\u0631\u0629"), R("Cost per km", display(result.costPerKm), "\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0644\u0643\u0644 \u0643\u064A\u0644\u0648\u0645\u062A\u0631")], P2("Estimates assume constant consumption and a price per litre in your chosen currency. Calculations use floating-point arithmetic; results are displayed to at most 15 significant digits.", "\u062A\u0642\u062F\u064A\u0631 \u0628\u0627\u0641\u062A\u0631\u0627\u0636 \u062B\u0628\u0627\u062A \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0648\u0633\u0639\u0631 \u0627\u0644\u0644\u062A\u0631 \u0628\u0627\u0644\u0639\u0645\u0644\u0629 \u0627\u0644\u062A\u064A \u062A\u062F\u062E\u0644\u0647\u0627. \u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0623\u0631\u0642\u0627\u0645\u064B\u0627 \u0639\u0627\u0626\u0645\u0629 \u0648\u062A\u064F\u0639\u0631\u0636 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u062D\u062A\u0649 15 \u0631\u0642\u0645\u064B\u0627 \u0645\u0647\u0645\u064B\u0627."));
});
add("aspect-ratio-calculator", [text2("baseWidth", "Original width (whole pixels)", "\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0623\u0635\u0644\u064A (\u0628\u0643\u0633\u0644\u0627\u062A \u0635\u062D\u064A\u062D\u0629)", "number", { min: 1, step: 1 }), text2("baseHeight", "Original height (whole pixels)", "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0623\u0635\u0644\u064A (\u0628\u0643\u0633\u0644\u0627\u062A \u0635\u062D\u064A\u062D\u0629)", "number", { min: 1, step: 1 }), text2("targetWidth", "Target width (leave blank if using height)", "\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639)", "number", { min: 1, step: 1 }), text2("targetHeight", "Target height (leave blank if using width)", "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0639\u0631\u0636)", "number", { min: 1, step: 1 }), select2("rounding", "Calculated dimension rounding", "\u062A\u0642\u0631\u064A\u0628 \u0627\u0644\u0628\u0639\u062F \u0627\u0644\u0645\u062D\u0633\u0648\u0628", [{ value: "nearest", label: L("Nearest pixel", "\u0623\u0642\u0631\u0628 \u0628\u0643\u0633\u0644") }, { value: "floor", label: L("Floor", "\u0644\u0623\u0633\u0641\u0644") }, { value: "ceil", label: L("Ceil", "\u0644\u0623\u0639\u0644\u0649") }])], { baseWidth: "1920", baseHeight: "1080", targetWidth: "1280", targetHeight: "", rounding: "nearest" }, (v) => {
  const baseWidth = Number(req(v.baseWidth, "baseWidth")), baseHeight = Number(req(v.baseHeight, "baseHeight")), targetWidth = v.targetWidth?.trim() ? Number(v.targetWidth) : void 0, targetHeight = v.targetHeight?.trim() ? Number(v.targetHeight) : void 0;
  const dimensions = calculateAspectRatioDimensions({ baseWidth, baseHeight, targetWidth, targetHeight, rounding: v.rounding }), ratio = simplifyAspectRatio(baseWidth, baseHeight);
  return out([R("Calculated dimensions", `${dimensions.width} \xD7 ${dimensions.height} px`, "\u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0645\u062D\u0633\u0648\u0628\u0629", true), R("Simplified ratio", `${ratio.width}:${ratio.height}`, "\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0628\u0633\u0637\u0629"), R("Pixel area", String(dimensions.width * dimensions.height), "\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A")], P2("Enter positive whole-number pixel dimensions and exactly one target dimension. The missing dimension is rounded to the selected pixel policy; the source ratio is preserved as closely as integer pixels allow. Limits use safe integers and a safe pixel area.", "\u0623\u062F\u062E\u0644 \u0623\u0628\u0639\u0627\u062F\u064B\u0627 \u0645\u0648\u062C\u0628\u0629 \u0645\u0646 \u0623\u0639\u062F\u0627\u062F \u0635\u062D\u064A\u062D\u0629 \u0645\u0646 \u0627\u0644\u0628\u0643\u0633\u0644\u060C \u0648\u0628\u0639\u062F\u064B\u0627 \u0645\u0637\u0644\u0648\u0628\u064B\u0627 \u0648\u0627\u062D\u062F\u064B\u0627 \u0641\u0642\u0637. \u064A\u064F\u0642\u0631\u0651\u0628 \u0627\u0644\u0628\u0639\u062F \u0627\u0644\u0646\u0627\u0642\u0635 \u0648\u0641\u0642 \u0627\u0644\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629\u060C \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0635\u062F\u0631 \u0642\u062F\u0631 \u0627\u0644\u0625\u0645\u0643\u0627\u0646 \u0628\u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0635\u062D\u064A\u062D\u0629. \u062A\u064F\u0637\u0628\u0651\u0642 \u062D\u062F\u0648\u062F \u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0627\u0644\u0635\u062D\u064A\u062D\u0629 \u0627\u0644\u0622\u0645\u0646\u0629 \u0648\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0628\u0643\u0633\u0644\u0627\u062A \u0627\u0644\u0622\u0645\u0646\u0629."));
});
add("hashtag-extractor", [text2("text", `Text (up to ${hashtagExtractorLimits.maxInputCharacters.toLocaleString()} UTF-16 characters)`, `\u0627\u0644\u0646\u0635 (\u062D\u062A\u0649 ${hashtagExtractorLimits.maxInputCharacters.toLocaleString()} \u0648\u062D\u062F\u0629 UTF-16)`, "textarea", { max: hashtagExtractorLimits.maxInputCharacters }), select2("unique", "Return each exact spelling once?", "\u0625\u0631\u062C\u0627\u0639 \u0643\u0644 \u0635\u064A\u0627\u063A\u0629 \u062D\u0631\u0641\u064A\u0629 \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629\u061F", [{ value: "no", label: L("No \u2014 keep occurrences", "\u0644\u0627 \u2014 \u0623\u0628\u0642\u0650 \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u0627\u062A") }, { value: "yes", label: L("Yes \u2014 deduplicate", "\u0646\u0639\u0645 \u2014 \u0623\u0632\u0644 \u0627\u0644\u062A\u0643\u0631\u0627\u0631") }]), text2("maxResults", `Maximum returned results (1\u2013${hashtagExtractorLimits.maxResults.toLocaleString()})`, `\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0644\u0646\u062A\u0627\u0626\u062C (1\u2013${hashtagExtractorLimits.maxResults.toLocaleString()})`, "number", { min: 1, max: hashtagExtractorLimits.maxResults, step: 1 })], { text: "Read #BMO and #\u0623\u062F\u0648\u0627\u062A, then #BMO again.", unique: "no", maxResults: "10000" }, (v, language) => {
  const maxResults = Number(req(v.maxResults, "maxResults")), result = extractHashtags(v.text ?? "", { unique: v.unique === "yes", maxResults });
  const tags = result.hashtags.join("\n");
  return out([tags ? R("Hashtags", tags, "\u0627\u0644\u0648\u0633\u0648\u0645", true) : localizedRow("Hashtags", "\u0627\u0644\u0648\u0633\u0648\u0645", P2("None found", "\u0644\u0645 \u062A\u064F\u0639\u062B\u0631 \u0639\u0644\u0649 \u0648\u0633\u0648\u0645"), language, true), R("Syntactic occurrences", String(result.occurrenceCount), "\u0627\u0644\u062A\u0643\u0631\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u064A\u0629"), R("Returned results", String(result.hashtags.length), "\u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0645\u0639\u0627\u062F\u0629")], P2("This uses generic Unicode hashtag syntax, not a platform-specific Twitter/X, Instagram, TikTok, or other social-network rule. A hashtag starts with # plus a Unicode letter or number; connector punctuation may continue it. Limits are measured in UTF-16 code units and returned results.", "\u062A\u0633\u062A\u062E\u062F\u0645 \u0647\u0630\u0647 \u0627\u0644\u0623\u062F\u0627\u0629 \u0642\u0648\u0627\u0639\u062F \u0639\u0627\u0645\u0629 \u0644\u0648\u0633\u0648\u0645 Unicode \u0648\u0644\u064A\u0633\u062A \u0642\u0648\u0627\u0639\u062F \u062E\u0627\u0635\u0629 \u0628\u0640Twitter/X \u0623\u0648 Instagram \u0623\u0648 TikTok \u0623\u0648 \u0623\u064A \u0645\u0646\u0635\u0629 \u0627\u062C\u062A\u0645\u0627\u0639\u064A\u0629. \u064A\u0628\u062F\u0623 \u0627\u0644\u0648\u0633\u0645 \u0628\u0640# \u062B\u0645 \u062D\u0631\u0641 \u0623\u0648 \u0631\u0642\u0645 Unicode\u060C \u0648\u064A\u0645\u0643\u0646 \u0623\u0646 \u062A\u0633\u062A\u0645\u0631 \u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0648\u0635\u0644 \u062F\u0627\u062E\u0644\u0647. \u062A\u064F\u0642\u0627\u0633 \u0627\u0644\u062D\u062F\u0648\u062F \u0628\u0648\u062D\u062F\u0627\u062A UTF-16 \u0648\u0628\u0639\u062F\u062F \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0645\u0639\u0627\u062F\u0629."));
});
add("json-validator-diagnostics", [text2("text", `JSON text (up to ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString()} UTF-16 characters)`, `\u0646\u0635 JSON (\u062D\u062A\u0649 ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString()} \u0648\u062D\u062F\u0629 UTF-16)`, "textarea", { rows: 10, max: jsonValidatorDiagnosticsLimits.maxInputCharacters })], { text: '{"name":"Ada","items":[1,2]}' }, (v, language) => {
  const result = validateJsonWithDiagnostics(v.text ?? "");
  const note = P2(`Strict JSON syntax only. Limits: ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString()} UTF-16 code units, ${jsonValidatorDiagnosticsLimits.maxDepth} nesting levels, and ${jsonValidatorDiagnosticsLimits.maxValues.toLocaleString()} values. Offsets are 0-based; lines and columns are 1-based. All locations count UTF-16 code units; CRLF counts as one line break.`, `\u0635\u064A\u0627\u063A\u0629 JSON \u0627\u0644\u0635\u0627\u0631\u0645\u0629 \u0641\u0642\u0637. \u0627\u0644\u062D\u062F\u0648\u062F: ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString()} \u0648\u062D\u062F\u0629 UTF-16 \u0648${jsonValidatorDiagnosticsLimits.maxDepth} \u0645\u0633\u062A\u0648\u0649 \u062A\u062F\u0627\u062E\u0644 \u0648${jsonValidatorDiagnosticsLimits.maxValues.toLocaleString()} \u0642\u064A\u0645\u0629. \u0627\u0644\u0625\u0632\u0627\u062D\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631\u061B \u0648\u0627\u0644\u0623\u0633\u0637\u0631 \u0648\u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 1. \u062A\u064F\u0642\u0627\u0633 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0628\u0648\u062D\u062F\u0627\u062A UTF-16\u060C \u0648\u062A\u064F\u062D\u0633\u0628 CRLF \u0643\u0633\u0637\u0631 \u0648\u0627\u062D\u062F.`);
  if (result.valid) return out([localizedRow("Status", "\u0627\u0644\u062D\u0627\u0644\u0629", P2("Valid JSON", "JSON \u0635\u0627\u0644\u062D"), language), localizedRow("Duplicate keys", "\u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0643\u0631\u0631\u0629", P2("Allowed by JSON grammar; values are not rewritten.", "\u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0641\u064A \u0642\u0648\u0627\u0639\u062F JSON\u061B \u0644\u0627 \u062A\u064F\u0639\u0627\u062F \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0642\u064A\u0645."), language)], note);
  const d = result.diagnostic, limited = d.code === "limit-input" || d.code === "limit-depth" || d.code === "limit-values";
  const status = limited ? P2("Resource limit exceeded \u2014 JSON was not fully checked", "\u062A\u062C\u0627\u0648\u0632 \u062D\u062F \u0627\u0644\u0645\u0648\u0627\u0631\u062F \u2014 \u0644\u0645 \u064A\u064F\u0641\u062D\u0635 JSON \u062D\u062A\u0649 \u0627\u0644\u0646\u0647\u0627\u064A\u0629") : P2("Invalid JSON", "JSON \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
  const [diagnosticEn, diagnosticAr] = d.message.split(" / ");
  const location = P2(`offset ${d.position.offset}, line ${d.position.line}, column ${d.position.column} (${d.position.precision})`, `\u0627\u0644\u0625\u0632\u0627\u062D\u0629 ${d.position.offset}\u060C \u0627\u0644\u0633\u0637\u0631 ${d.position.line}\u060C \u0627\u0644\u0639\u0645\u0648\u062F ${d.position.column} (${d.position.precision === "exact" ? "\u062F\u0642\u064A\u0642" : "\u062A\u0642\u0631\u064A\u0628\u064A"})`);
  const uncertaintyAr = d.code === "limit-input" ? "\u0642\u062F \u064A\u0642\u0639 \u0645\u0648\u0636\u0639 \u0627\u0644\u062E\u0637\u0623 \u0627\u0644\u0641\u0639\u0644\u064A \u0644\u0627\u062D\u0642\u064B\u0627 \u0641\u064A \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0630\u064A \u0644\u0645 \u064A\u064F\u0641\u062D\u0635." : d.code === "limit-depth" ? "\u0645\u0648\u0636\u0639 \u0627\u0644\u062D\u062F \u062F\u0642\u064A\u0642\u060C \u0644\u0643\u0646 \u0644\u0645 \u064A\u064F\u062D\u062F\u0651\u062F \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0645\u062E\u0627\u0644\u0641 \u062A\u0641\u0635\u064A\u0644\u064B\u0627." : "\u0645\u0648\u0636\u0639 \u0627\u0644\u062D\u062F \u062F\u0642\u064A\u0642\u061B \u0644\u0645 \u064A\u0633\u062A\u0645\u0631 \u0627\u0644\u0641\u062D\u0635 \u0628\u0639\u062F\u0647 \u0628\u0633\u0628\u0628 \u062D\u062F \u0627\u0644\u0645\u0648\u0627\u0631\u062F.";
  return out([localizedRow("Status", "\u0627\u0644\u062D\u0627\u0644\u0629", status, language), localizedRow("Diagnostic", "\u0627\u0644\u062A\u0634\u062E\u064A\u0635", P2(diagnosticEn, diagnosticAr ?? diagnosticEn), language, true), localizedRow("Location", "\u0627\u0644\u0645\u0648\u0642\u0639", location, language), ...d.position.uncertainty ? [localizedRow("Limit note", "\u0645\u0644\u0627\u062D\u0638\u0629 \u0627\u0644\u062D\u062F", P2(d.position.uncertainty, uncertaintyAr), language)] : []], note);
});
add("sqlite-in-clause-generator", [text2("text", "Text values (one per line)", "\u0642\u064A\u0645 \u0646\u0635\u064A\u0629 (\u0642\u064A\u0645\u0629 \u0644\u0643\u0644 \u0633\u0637\u0631)", "textarea", { max: 1e6 })], { text: "Ada\nO'Brien" }, (v) => {
  const input = present(v.text, "values");
  if (input.length > 1e6) throw new Error("Input exceeds 1,000,000 characters / \u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  const lines = input.split(/\r\n|\r|\n/);
  if (lines.length > 1 && lines[lines.length - 1] === "") lines.pop();
  return out([R("SQLite IN list", generateSqlInClause(lines, { valueType: "text" }), "\u0642\u0627\u0626\u0645\u0629 SQLite IN", true)], P2("SQLite text literals only; one value per line, including interior empty lines. A final line ending is ignored. This does not execute SQL. For runtime or untrusted values use parameterized queries, not generated SQL. Other database dialects are not supported.", "\u064A\u0646\u0634\u0626 \u0642\u064A\u0645\u064B\u0627 \u0646\u0635\u064A\u0629 \u0644\u0640SQLite \u0641\u0642\u0637: \u0642\u064A\u0645\u0629 \u0644\u0643\u0644 \u0633\u0637\u0631 \u0628\u0645\u0627 \u0641\u064A \u0630\u0644\u0643 \u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629\u060C \u0648\u062A\u064F\u062A\u062C\u0627\u0647\u0644 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0623\u062E\u064A\u0631\u0629. \u0644\u0627 \u062A\u0646\u0641\u0651\u0630 \u0627\u0644\u0623\u062F\u0627\u0629 \u0623\u0648\u0627\u0645\u0631 SQL. \u0644\u0644\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0645\u0648\u062B\u0648\u0642\u0629 \u0623\u0648 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0633\u062A\u0639\u0644\u0627\u0645\u0627\u062A \u0628\u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0628\u062F\u0644 SQL \u0627\u0644\u0645\u064F\u0648\u0644\u0651\u062F. \u0644\u0627 \u062A\u064F\u062F\u0639\u0645 \u0644\u0647\u062C\u0627\u062A \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u062E\u0631\u0649."));
});
var csvDelimiterOptions = CSV_DELIMITER_OPTIONS.map((option) => ({ value: option.value, label: P2(option.en, option.ar) }));
var csvYesNo = (value) => {
  if (value !== "yes" && value !== "no") throw new Error("Choose yes or no / \u0627\u062E\u062A\u0631 \u0646\u0639\u0645 \u0623\u0648 \u0644\u0627");
  return value === "yes";
};
var csvYesNoOptions = [{ value: "no", label: L("No", "\u0644\u0627") }, { value: "yes", label: L("Yes", "\u0646\u0639\u0645") }];
add("csv-cleaner", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions), select2("trimCells", "Trim cell edges (changes values)?", "\u062A\u0642\u0644\u064A\u0645 \u062D\u0648\u0627\u0641 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 (\u064A\u063A\u064A\u0651\u0631 \u0627\u0644\u0642\u064A\u0645)\u061F", csvYesNoOptions), select2("removeBlankRows", "Remove empty data rows?", "\u062D\u0630\u0641 \u0635\u0641\u0648\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u0627\u0631\u063A\u0629\u061F", csvYesNoOptions), select2("removeDuplicateRows", "Remove duplicate data rows?", "\u062D\u0630\u0641 \u0635\u0641\u0648\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0643\u0631\u0631\u0629\u061F", csvYesNoOptions)], { text: "name,city\n Ada ,Cairo\n,\n Ada ,Cairo", delimiter: "comma", trimCells: "no", removeBlankRows: "no", removeDuplicateRows: "no" }, (v) => {
  const r = cleanCsv(v.text ?? "", { delimiter: v.delimiter, trimCells: csvYesNo(v.trimCells), removeBlankRows: csvYesNo(v.removeBlankRows), removeDuplicateRows: csvYesNo(v.removeDuplicateRows) });
  return out([R("Cleaned CSV", r.csv, "CSV \u0628\u0639\u062F \u0627\u0644\u062A\u0646\u0638\u064A\u0641", true), R("Changed cells", String(r.changedCells), "\u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0645\u0639\u062F\u0651\u0644\u0629"), R("Removed blank rows", String(r.removedBlankRows), "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0627\u0644\u0645\u062D\u0630\u0648\u0641\u0629"), R("Removed duplicate rows", String(r.removedDuplicateRows), "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u0643\u0631\u0631\u0629 \u0627\u0644\u0645\u062D\u0630\u0648\u0641\u0629"), R("Data rows before / after", `${r.dataRowsBefore} / ${r.dataRowsAfter}`, "\u0635\u0641\u0648\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u0628\u0644 / \u0628\u0639\u062F")], P2("Selected operations change data; all are off by default. Trimming applies to headers as well. Blank means empty after any selected trimming, and deduplication keeps the first data row; changed-cell counts include cells in rows later removed. The first row remains the header. Formula-like values may be interpreted by spreadsheet apps. Limits: 1,000,000 characters, 20,000 data rows, 200 columns.", "\u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u062D\u062F\u062F\u0629 \u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u061B \u0648\u0647\u064A \u0645\u0639\u0637\u0644\u0629 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627. \u064A\u0634\u0645\u0644 \u062A\u0642\u0644\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0623\u064A\u0636\u064B\u0627. \u0627\u0644\u0635\u0641 \u0641\u0627\u0631\u063A \u0625\u0630\u0627 \u0643\u0627\u0646\u062A \u062E\u0644\u0627\u064A\u0627\u0647 \u0641\u0627\u0631\u063A\u0629 \u0628\u0639\u062F \u0623\u064A \u062A\u0642\u0644\u064A\u0645 \u0645\u062D\u062F\u062F\u060C \u0648\u062D\u0630\u0641 \u0627\u0644\u062A\u0643\u0631\u0627\u0631 \u064A\u062D\u062A\u0641\u0638 \u0628\u0623\u0648\u0644 \u0635\u0641 \u0628\u064A\u0627\u0646\u0627\u062A\u061B \u064A\u0634\u0645\u0644 \u0639\u062F\u062F \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0645\u0639\u062F\u0644\u0629 \u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u062D\u0630\u0648\u0641\u0629 \u0644\u0627\u062D\u0642\u064B\u0627. \u064A\u0628\u0642\u0649 \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0639\u0646\u0648\u0627\u0646\u064B\u0627. \u0642\u062F \u062A\u0641\u0633\u0631 \u0628\u0631\u0627\u0645\u062C \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: 1000000 \u0645\u062D\u0631\u0641 \u064820000 \u0635\u0641 \u0628\u064A\u0627\u0646\u0627\u062A \u0648200 \u0639\u0645\u0648\u062F."));
});
add("csv-group-summary", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions), text2("groupColumn", "Group-by column header", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0627\u0644\u062A\u062C\u0645\u064A\u0639", "text", { max: 256 }), text2("valueColumn", "Numeric value column header", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0642\u0645\u064A\u0629", "text", { max: 256 })], { text: "department,amount\nSales,10\nSupport,4\nSales,6", delimiter: "comma", groupColumn: "department", valueColumn: "amount" }, (v) => {
  const result = summarizeCsvGroups(v.text ?? "", { delimiter: v.delimiter, groupColumn: req(v.groupColumn, "groupColumn"), valueColumn: req(v.valueColumn, "valueColumn") });
  return out([R("Grouped summary CSV", result.csv, "CSV \u0627\u0644\u0645\u0644\u062E\u0635 \u0628\u0627\u0644\u062A\u062C\u0645\u064A\u0639", true), R("Groups", String(result.groups.length), "\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A"), R("Data rows", String(result.dataRows), "\u0635\u0641\u0648\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A")], P2("Processed locally in your browser; no data is uploaded. Groups use exact, case-sensitive cell values in first-seen order. Numeric input is limited to 15 significant digits and the supported safe range; floating-point arithmetic may round results. Output columns are group, count, sum, average, min, and max. Spreadsheet apps may interpret formula-like group values. Limits: 1,000,000 input/output characters, 20,000 data rows, 200 columns, and 20,000 groups.", "\u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0648\u0644\u0627 \u062A\u064F\u0631\u0641\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0642\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u062D\u0631\u0641\u064A\u064B\u0627 \u0645\u0639 \u0645\u0631\u0627\u0639\u0627\u0629 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641 \u0648\u062A\u0631\u062A\u064A\u0628 \u0623\u0648\u0644 \u0638\u0647\u0648\u0631. \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0631\u0642\u0645\u064A \u0645\u062D\u062F\u0648\u062F \u0628\u064015 \u0631\u0642\u0645\u064B\u0627 \u0645\u0647\u0645\u064B\u0627 \u0648\u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0622\u0645\u0646 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u060C \u0648\u0642\u062F \u062A\u064F\u0642\u0631\u0651\u0628 \u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0645\u0629 \u0627\u0644\u0646\u062A\u0627\u0626\u062C. \u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0646\u0627\u062A\u062C \u0647\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0648\u0627\u0644\u0639\u062F\u062F \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0648\u0627\u0644\u0623\u062F\u0646\u0649 \u0648\u0627\u0644\u0623\u0642\u0635\u0649. \u0642\u062F \u062A\u0641\u0633\u0651\u0631 \u0628\u0631\u0627\u0645\u062C \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0642\u064A\u0645 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0625\u062E\u0631\u0627\u062C\u060C \u064820000 \u0635\u0641 \u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0648200 \u0639\u0645\u0648\u062F\u060C \u064820000 \u0645\u062C\u0645\u0648\u0639\u0629."));
});
add("csv-split-column", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions), text2("columnName", "Column header to split", "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0631\u0627\u062F \u062A\u0642\u0633\u064A\u0645\u0647", "text", { max: 256 }), text2("separator", "Literal split separator", "\u0641\u0627\u0635\u0644 \u0627\u0644\u062A\u0642\u0633\u064A\u0645 \u0627\u0644\u062D\u0631\u0641\u064A", "text", { max: 100 }), text2("leftName", "First new column header", "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u062C\u062F\u064A\u062F \u0627\u0644\u0623\u0648\u0644", "text", { max: 256 }), text2("rightName", "Second new column header", "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u062C\u062F\u064A\u062F \u0627\u0644\u062B\u0627\u0646\u064A", "text", { max: 256 })], { text: "full_name,city\nAda|Lovelace,London", delimiter: "comma", columnName: "full_name", separator: "|", leftName: "first", rightName: "last" }, (v) => out([R("Split CSV", splitCsvColumn(v.text ?? "", { delimiter: v.delimiter, columnName: req(v.columnName, "columnName"), separator: rawReq(v.separator, "separator"), outputColumnNames: [req(v.leftName, "leftName"), req(v.rightName, "rightName")] }), "CSV \u0628\u0639\u062F \u0627\u0644\u062A\u0642\u0633\u064A\u0645", true)], P2("Splits the selected column into exactly two new columns using a literal separator. Every selected cell must split into exactly two parts, otherwise the input is rejected; other columns and records are preserved. Formula-like values may be interpreted by spreadsheet apps. Limits: 1,000,000 characters, 20,000 records including the header, and 200 output columns.", "\u064A\u0642\u0633\u0645 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u062D\u062F\u062F \u0625\u0644\u0649 \u0639\u0645\u0648\u062F\u064A\u0646 \u062C\u062F\u064A\u062F\u064A\u0646 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0641\u0627\u0635\u0644 \u062D\u0631\u0641\u064A. \u064A\u062C\u0628 \u0623\u0646 \u062A\u0646\u0642\u0633\u0645 \u0643\u0644 \u062E\u0644\u064A\u0629 \u0645\u062D\u062F\u062F\u0629 \u0625\u0644\u0649 \u062C\u0632\u0623\u064A\u0646 \u0628\u0627\u0644\u0636\u0628\u0637 \u0648\u0625\u0644\u0627 \u064A\u064F\u0631\u0641\u0636 \u0627\u0644\u0625\u062F\u062E\u0627\u0644\u061B \u0648\u062A\u064F\u062D\u0641\u0638 \u0628\u0642\u064A\u0629 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0648\u0627\u0644\u0633\u062C\u0644\u0627\u062A. \u0642\u062F \u062A\u0641\u0633\u0631 \u0628\u0631\u0627\u0645\u062C \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: 1000000 \u0645\u062D\u0631\u0641 \u064820000 \u0633\u062C\u0644 \u062A\u0634\u0645\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648200 \u0639\u0645\u0648\u062F \u0644\u0644\u0646\u0627\u062A\u062C.")));
add("csv-delimiter-converter", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("sourceDelimiter", "Source delimiter", "\u0641\u0627\u0635\u0644 \u0627\u0644\u0645\u0635\u062F\u0631", csvDelimiterOptions), select2("targetDelimiter", "Output delimiter", "\u0641\u0627\u0635\u0644 \u0627\u0644\u0625\u062E\u0631\u0627\u062C", csvDelimiterOptions)], { text: 'name,notes\nAda,"hello, world"', sourceDelimiter: "comma", targetDelimiter: "tab" }, (v) => {
  const source = v.sourceDelimiter, target = v.targetDelimiter;
  return out([R("Converted CSV", convertCsvDelimiter(v.text ?? "", source, target), "CSV \u0627\u0644\u0645\u062D\u0648\u0644", true)], P2("Strict RFC-style CSV conversion. Cell values are preserved exactly; quoted delimiters, doubled quotes, embedded CR/LF/CRLF, blank records, empty trailing columns, Unicode, and a leading BOM are supported. Formula-like values are not altered or evaluated, but spreadsheets may interpret them when opening the output. Limits: 1,000,000 characters, 20,000 records, 200 columns.", "\u062A\u062D\u0648\u064A\u0644 CSV \u0648\u0641\u0642 \u0623\u0633\u0644\u0648\u0628 RFC \u0627\u0644\u0635\u0627\u0631\u0645. \u062A\u064F\u062D\u0641\u0638 \u0642\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0643\u0645\u0627 \u0647\u064A\u061B \u0648\u062A\u064F\u062F\u0639\u0645 \u0627\u0644\u0641\u0648\u0627\u0635\u0644 \u0627\u0644\u0645\u0642\u062A\u0628\u0633\u0629 \u0648\u0627\u0644\u0627\u0642\u062A\u0628\u0627\u0633\u0627\u062A \u0627\u0644\u0645\u0636\u0627\u0639\u0641\u0629 \u0648\u0627\u0644\u0623\u0633\u0637\u0631 CR/LF/CRLF \u0627\u0644\u0645\u0636\u0645\u0646\u0629 \u0648\u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0648\u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629 \u0648Unicode \u0648BOM \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u0644\u0627 \u062A\u064F\u0639\u062F\u0651\u0644 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0648\u0644\u0627 \u062A\u064F\u0641\u0633\u0651\u0631\u060C \u0644\u0643\u0646 \u0642\u062F \u062A\u0641\u0633\u0631\u0647\u0627 \u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0639\u0646\u062F \u0641\u062A\u062D \u0627\u0644\u0646\u0627\u062A\u062C. \u0627\u0644\u062D\u062F\u0648\u062F: 1000000 \u0645\u062D\u0631\u0641 \u064820000 \u0633\u062C\u0644 \u0648200 \u0639\u0645\u0648\u062F."));
});
add("csv-transpose", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions)], { text: "name,age\nAda,36", delimiter: "comma" }, (v) => {
  const delimiter = v.delimiter;
  return out([R("Transposed CSV", transposeCsvDelimiter(v.text ?? "", delimiter), "CSV \u0628\u0639\u062F \u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0648\u0627\u0644\u0623\u0639\u0645\u062F\u0629", true)], P2("CSV transpose preserves cell values, quotes, and embedded line breaks; irregular rows are rejected. Spreadsheets may interpret formula-like values. Limits: 1,000,000 characters in input and output; at most 200 rows and 200 columns.", "\u064A\u062D\u0627\u0641\u0638 \u062A\u0628\u062F\u064A\u0644 CSV \u0639\u0644\u0649 \u0642\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0648\u0627\u0644\u0627\u0642\u062A\u0628\u0627\u0633\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629\u061B \u0648\u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0635\u0641\u0648\u0641 \u063A\u064A\u0631 \u0627\u0644\u0645\u062A\u0633\u0627\u0648\u064A\u0629. \u0642\u062F \u062A\u0641\u0633\u0631 \u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A. \u0627\u0644\u062D\u062F\u0648\u062F: 1000000 \u0645\u062D\u0631\u0641 \u0641\u064A \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0646\u0627\u062A\u062C\u060C \u0648200 \u0635\u0641 \u0648200 \u0639\u0645\u0648\u062F \u0643\u062D\u062F \u0623\u0642\u0635\u0649."));
});
add("csv-to-sql", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), text2("tableName", "SQLite table name", "\u0627\u0633\u0645 \u062C\u062F\u0648\u0644 SQLite", "text", { max: 256 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions)], { text: "name,city\nAda,London", tableName: "people", delimiter: "comma" }, (v) => out([R("SQLite INSERT statements", convertCsvToSqlInsert({ input: v.text ?? "", delimiter: v.delimiter, tableName: v.tableName ?? "" }), "\u0623\u0648\u0627\u0645\u0631 SQLite INSERT", true)], P2("The first row names the columns. Values become SQL text literals; SQLite column affinity can change their stored type. No SQL is executed. Empty input or headers only produce no statements. Limits: 1,000,000 input characters, 19,999 data rows, 200 columns, and 10,000,000 output characters.", "\u064A\u062D\u062F\u062F \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0639\u0645\u062F\u0629. \u062A\u064F\u0643\u062A\u0628 \u0627\u0644\u0642\u064A\u0645 \u0643\u0646\u0635\u0648\u0635 SQL\u060C \u0648\u0642\u062F \u064A\u063A\u064A\u0651\u0631 \u0646\u0648\u0639 \u0639\u0645\u0648\u062F SQLite \u0646\u0648\u0639\u0647\u0627 \u0627\u0644\u0645\u062E\u0632\u064E\u0651\u0646. \u0644\u0627 \u062A\u064F\u0646\u0641\u064E\u0651\u0630 \u0623\u064A \u0623\u0648\u0627\u0645\u0631. \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0641\u0627\u0631\u063A \u0623\u0648 \u0635\u0641 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u062D\u062F\u0647 \u0644\u0627 \u064A\u0646\u062A\u062C \u0623\u0648\u0627\u0645\u0631. \u0627\u0644\u062D\u062F\u0648\u062F: 1000000 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u064819999 \u0635\u0641 \u0628\u064A\u0627\u0646\u0627\u062A \u0648200 \u0639\u0645\u0648\u062F \u064810000000 \u0645\u062D\u0631\u0641 \u0644\u0644\u0646\u0627\u062A\u062C.")));
add("csv-formatter", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions), select2("lineEnding", "Record line ending", "\u0646\u0647\u0627\u064A\u0629 \u0633\u0637\u0631 \u0627\u0644\u0633\u062C\u0644", [{ value: "crlf", label: L("CRLF (Windows)", "CRLF (\u0648\u064A\u0646\u062F\u0648\u0632)") }, { value: "lf", label: L("LF (Unix)", "LF (\u064A\u0648\u0646\u0643\u0633)") }]), select2("trimCells", "Trim cell whitespace?", "\u0647\u0644 \u062A\u0642\u0644\u0651\u0645 \u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u062D\u0648\u0644 \u0627\u0644\u062E\u0644\u0627\u064A\u0627\u061F", [{ value: "no", label: L("No \u2014 preserve cell values", "\u0644\u0627 \u2014 \u0627\u062D\u062A\u0641\u0638 \u0628\u0642\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627") }, { value: "yes", label: L("Yes \u2014 trim cell edges", "\u0646\u0639\u0645 \u2014 \u0642\u0644\u0651\u0645 \u062D\u0648\u0627\u0641 \u0627\u0644\u062E\u0644\u0627\u064A\u0627") }]), select2("trailingNewline", "Final line ending?", "\u0647\u0644 \u062A\u0636\u064A\u0641 \u0646\u0647\u0627\u064A\u0629 \u0633\u0637\u0631 \u0623\u062E\u064A\u0631\u0629\u061F", [{ value: "yes", label: L("Yes", "\u0646\u0639\u0645") }, { value: "no", label: L("No", "\u0644\u0627") }])], { text: 'name,note\nAda,"hello, world"', delimiter: "comma", lineEnding: "crlf", trimCells: "no", trailingNewline: "yes" }, (v) => out([R("Formatted CSV", formatCsv(v.text ?? "", v.delimiter, { lineEnding: v.lineEnding, trimCells: csvYesNo(v.trimCells), trailingNewline: csvYesNo(v.trailingNewline) }), "CSV \u0627\u0644\u0645\u0646\u0633\u0642", true)], P2(`CSV formatting normalizes quoting and record line endings. Trimming is optional and changes cell values; by default values are preserved. ${CSV_FORMULA_WARNING} Limits: 1,000,000 characters, 20,000 records, 200 columns.`, `\u064A\u0646\u0633\u0642 CSV \u0627\u0644\u0627\u0642\u062A\u0628\u0627\u0633\u0627\u062A \u0648\u0646\u0647\u0627\u064A\u0627\u062A \u0623\u0633\u0637\u0631 \u0627\u0644\u0633\u062C\u0644\u0627\u062A. \u062A\u0642\u0644\u064A\u0645 \u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0627\u062E\u062A\u064A\u0627\u0631\u064A \u0648\u064A\u063A\u064A\u0631 \u0642\u064A\u0645 \u0627\u0644\u062E\u0644\u0627\u064A\u0627\u061B \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u064A\u062D\u0627\u0641\u0638 \u0639\u0644\u064A\u0647\u0627. \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u062A\u0628\u0642\u0649 \u0643\u0645\u0627 \u0647\u064A\u060C \u0644\u0643\u0646 \u0642\u062F \u062A\u0641\u0633\u0631\u0647\u0627 \u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0639\u0646\u062F \u0641\u062A\u062D \u0627\u0644\u0645\u0644\u0641. \u0627\u0644\u062D\u062F\u0648\u062F: 1000000 \u0645\u062D\u0631\u0641 \u064820000 \u0633\u062C\u0644 \u0648200 \u0639\u0645\u0648\u062F.`)));
add("mock-csv", [text2("schema", "Schema \u2014 one per line: name:type; types: text, integer, decimal, boolean, date, email, uuid", "\u0627\u0644\u0645\u062E\u0637\u0637 \u2014 \u0643\u0644 \u0633\u0637\u0631 \u0627\u0644\u0627\u0633\u0645:\u0627\u0644\u0646\u0648\u0639\u061B \u0627\u0644\u0623\u0646\u0648\u0627\u0639: text, integer, decimal, boolean, date, email, uuid", "textarea", { rows: 8, max: 2e4 }), f("count", "Data rows (1\u20135,000)", "\u0635\u0641\u0648\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A (1\u20135000)", "number", { min: 1, max: 5e3, step: 1 }), f("seed", "Seed (0\u20134,294,967,295)", "\u0627\u0644\u0628\u0630\u0631\u0629 (0\u20134294967295)", "number", { min: 0, max: 4294967295, step: 1 })], { schema: "name:text\nemail:email\nactive:boolean\ncreated:date", count: "20", seed: "42" }, (v) => out([R("Synthetic CSV", generateCsvMock(v.schema ?? "", Number(req(v.count, "count")), Number(req(v.seed, "seed"))), "CSV \u0627\u0635\u0637\u0646\u0627\u0639\u064A", true)], P2("Generates deterministic synthetic data locally. Email addresses use the reserved example.invalid domain; no real people or email delivery are involved. Reuse the same seed to reproduce a dataset. UUID-like values are deterministic and must not be used as security tokens. Supported types: text, integer, decimal, boolean, date, email, uuid. Limits: 1\u20135,000 rows, 100 columns, 20,000 schema characters, and 1,000,000 output characters. Spreadsheet programs may interpret formula-like column names when opening the CSV.", "\u064A\u0646\u0634\u0626 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0635\u0637\u0646\u0627\u0639\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0648\u0644\u064A\u062F \u0645\u062D\u0644\u064A\u064B\u0627. \u062A\u0633\u062A\u062E\u062F\u0645 \u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062D\u062C\u0648\u0632 example.invalid\u061B \u0648\u0644\u0627 \u062A\u062A\u0639\u0644\u0642 \u0628\u0623\u0634\u062E\u0627\u0635 \u062D\u0642\u064A\u0642\u064A\u064A\u0646 \u0648\u0644\u0627 \u062A\u0631\u0633\u0644 \u0628\u0631\u064A\u062F\u064B\u0627. \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0628\u0630\u0631\u0629 \u0646\u0641\u0633\u0647\u0627 \u0644\u0625\u0639\u0627\u062F\u0629 \u0625\u0646\u062A\u0627\u062C \u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u0627\u0644\u0645\u0639\u0631\u0651\u0641\u0627\u062A \u0645\u062A\u0648\u0642\u0639\u0629 \u0648\u0644\u0627 \u062A\u0635\u0644\u062D \u0644\u0631\u0645\u0648\u0632 \u0627\u0644\u0623\u0645\u0627\u0646. \u0627\u0644\u0623\u0646\u0648\u0627\u0639: text \u0648integer \u0648decimal \u0648boolean \u0648date \u0648email \u0648uuid. \u0627\u0644\u062D\u062F\u0648\u062F: 1\u20135000 \u0635\u0641 \u0648100 \u0639\u0645\u0648\u062F \u064820000 \u0645\u062D\u0631\u0641 \u0644\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0646\u0627\u062A\u062C. \u0642\u062F \u062A\u0641\u0633\u0631 \u0628\u0631\u0627\u0645\u062C \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0639\u0646\u062F \u0641\u062A\u062D CSV.")));
add("csv-missing-values", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions), text2("missingTokens", "Missing-value markers (one per line; optional)", "\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0646\u0627\u0642\u0635\u0629 (\u0639\u0644\u0627\u0645\u0629 \u0641\u064A \u0643\u0644 \u0633\u0637\u0631\u061B \u0627\u062E\u062A\u064A\u0627\u0631\u064A)", "textarea", { rows: 4, defaultValue: "NA\nN/A\nNULL\nnull", max: 1e4 })], { text: "name,score\nAda,10\nBen,NA\nCara,", delimiter: "comma", missingTokens: "NA\nN/A\nNULL\nnull" }, (v, language) => {
  const tokens = (v.missingTokens ?? "").split(/\r?\n/).map((token) => token.trim()).filter(Boolean), result = analyzeCsvMissingValues(v.text ?? "", v.delimiter, tokens.length ? { missingTokens: tokens } : {}), labels = language === "ar" ? { total: "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0646\u0627\u0642\u0635\u0629", rows: "\u0635\u0641\u0648\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", column: "\u0627\u0644\u0639\u0645\u0648\u062F", missing: "\u0646\u0627\u0642\u0635", samples: "\u0639\u064A\u0646\u0627\u062A" } : { total: "Total missing cells", rows: "Data rows", column: "Column", missing: "Missing", samples: "Samples" };
  const rows = [R("Total missing cells", String(result.totalMissingCount), "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0646\u0627\u0642\u0635\u0629"), R("Data rows", String(result.dataRowCount), "\u0635\u0641\u0648\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A")];
  for (const column of result.columns) {
    const samples = column.samples.length ? `
${labels.samples}: ${column.samples.map((sample) => `${sample.rowNumber}: ${JSON.stringify(sample.value)}`).join(", ")}` : "";
    rows.push(R(`Column: ${column.name}`, `${labels.missing}: ${column.count}/${result.dataRowCount} (${column.percentage.toFixed(2)}%)${samples}`, `\u0627\u0644\u0639\u0645\u0648\u062F: ${column.name}`, true));
  }
  return out(rows, P2("Blank and whitespace-only cells are always missing. Optional markers are trimmed and matched case-sensitively; 0 and false remain values. Up to 10 record-numbered samples are shown per column. Processed locally.", "\u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0623\u0648 \u0627\u0644\u0645\u0643\u0648\u0651\u0646\u0629 \u0645\u0646 \u0645\u0633\u0627\u0641\u0627\u062A \u0641\u0642\u0637 \u062A\u064F\u0639\u062F \u0646\u0627\u0642\u0635\u0629 \u062F\u0627\u0626\u0645\u064B\u0627. \u062A\u064F\u0642\u0644\u0651\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u0648\u062A\u064F\u0637\u0627\u0628\u0642 \u0645\u0639 \u0645\u0631\u0627\u0639\u0627\u0629 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641\u061B \u0648\u062A\u0638\u0644 0 \u0648false \u0642\u064A\u0645\u062A\u064A\u0646. \u062A\u064F\u0639\u0631\u0636 \u062D\u062A\u0649 10 \u0639\u064A\u0646\u0627\u062A \u0645\u0631\u0642\u0645\u0629 \u0643\u0633\u062C\u0644\u0627\u062A \u0644\u0643\u0644 \u0639\u0645\u0648\u062F. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627."));
});
add("csv-merge-columns", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }), select2("delimiter", "Delimiter", "\u0627\u0644\u0641\u0627\u0635\u0644", csvDelimiterOptions), text2("firstColumn", "First column header", "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0623\u0648\u0644", "text", { max: 256 }), text2("secondColumn", "Second column header", "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u062B\u0627\u0646\u064A", "text", { max: 256 }), text2("newColumn", "New column header", "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u062C\u062F\u064A\u062F", "text", { max: 256 }), text2("separator", "Text between merged values", "\u0627\u0644\u0646\u0635 \u0628\u064A\u0646 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u062F\u0645\u062C\u0629", "text", { max: 100 })], { text: "first,last\nAda,Lovelace", delimiter: "comma", firstColumn: "first", secondColumn: "last", newColumn: "full_name", separator: " " }, (v) => out([R("Merged CSV", mergeCsvColumns(v.text ?? "", { delimiter: v.delimiter, firstColumn: req(v.firstColumn, "firstColumn"), secondColumn: req(v.secondColumn, "secondColumn"), newColumn: req(v.newColumn, "newColumn"), separator: present(v.separator, "separator") }), "CSV \u0627\u0644\u0645\u062F\u0645\u062C", true)], P2("The selected columns are replaced by one column at the first column\u2019s position; every other column and record is retained. The result uses CRLF. Formula-like values remain unchanged and may be interpreted by spreadsheet programs. Limits: 1,000,000 characters, 20,000 data records, 200 columns, and a 100-character separator. Processed locally.", "\u064A\u064F\u0633\u062A\u0628\u062F\u0644 \u0627\u0644\u0639\u0645\u0648\u062F\u0627\u0646 \u0627\u0644\u0645\u062D\u062F\u062F\u0627\u0646 \u0628\u0639\u0645\u0648\u062F \u0648\u0627\u062D\u062F \u0641\u064A \u0645\u0648\u0636\u0639 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0623\u0648\u0644\u061B \u0648\u062A\u064F\u062D\u0641\u0638 \u0628\u0642\u064A\u0629 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0648\u0627\u0644\u0633\u062C\u0644\u0627\u062A. \u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0646\u0627\u062A\u062C CRLF. \u062A\u0628\u0642\u0649 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0643\u0645\u0627 \u0647\u064A \u0648\u0642\u062F \u062A\u0641\u0633\u0631\u0647\u0627 \u0628\u0631\u0627\u0645\u062C \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F: 1000000 \u0645\u062D\u0631\u0641 \u064820000 \u0633\u062C\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0648200 \u0639\u0645\u0648\u062F \u0648\u0641\u0627\u0635\u0644 \u0645\u0646 100 \u0645\u062D\u0631\u0641 \u0643\u062D\u062F \u0623\u0642\u0635\u0649. \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u064B\u0627.")));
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
add("csv-to-jsonl", [text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 })], { text: "name,active\nAda,true" }, (v) => {
  const rows = parseBoundedCsv(req(v.text, "CSV"));
  if (rows.length < 2) throw new Error("CSV needs a header and at least one data row / CSV \u064A\u062D\u062A\u0627\u062C \u0639\u0646\u0648\u0627\u0646\u064B\u0627 \u0648\u0635\u0641 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u062D\u062F\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");
  const headers = rows[0];
  const normalized = /* @__PURE__ */ new Set();
  for (const header of headers) {
    const key = header.trim().toLocaleLowerCase("en-US");
    if (!key || normalized.has(key)) throw new Error("CSV headers must be non-empty and unique, ignoring case / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629 \u0648\u0641\u0631\u064A\u062F\u0629 \u0645\u0639 \u062A\u062C\u0627\u0647\u0644 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641");
    normalized.add(key);
  }
  const data = rows.slice(1);
  if (data.some((row) => row.length !== headers.length)) throw new Error("Every CSV row must match the header column count / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0639\u062F\u062F \u0623\u0639\u0645\u062F\u0629 \u0643\u0644 \u0635\u0641 \u0639\u062F\u062F \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646");
  const jsonl = data.map((row) => JSON.stringify(Object.fromEntries(headers.map((header, index) => [header, row[index]])))).join("\n");
  if (jsonl.length > 1e6) throw new Error("JSONL output exceeds 1,000,000 characters / \u062A\u062C\u0627\u0648\u0632 \u0646\u0627\u062A\u062C JSONL \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  return out([R("JSONL records", jsonl, "\u0633\u062C\u0644\u0627\u062A JSONL", true), R("Data records", String(data.length), "\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A")], P2("Each CSV cell is preserved as a JSON string. Headers must be unique and every record must have the same number of fields. Limits: 1,000,000 input/output characters, 20,000 data records, and 200 columns.", "\u062A\u064F\u062D\u0641\u0638 \u0643\u0644 \u062E\u0644\u064A\u0629 CSV \u0643\u0646\u0635 JSON. \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u0631\u064A\u062F\u0629 \u0648\u0623\u0646 \u064A\u062A\u0637\u0627\u0628\u0642 \u0639\u062F\u062F \u0627\u0644\u062D\u0642\u0648\u0644 \u0641\u064A \u0643\u0644 \u0633\u062C\u0644. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0646\u0627\u062A\u062C\u060C \u064820000 \u0633\u062C\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0648200 \u0639\u0645\u0648\u062F."));
});
add("jsonl-to-csv", [text2("text", "JSONL input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 JSONL (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 })], { text: '{"name":"Ada","active":true}' }, (v) => {
  const source = req(v.text, "JSONL").replace(/^\uFEFF/, "");
  if (source.length > 1e6) throw new Error("JSONL may not exceed 1,000,000 characters / \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 JSONL \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  const lines = source.split(/\r\n|\r|\n/);
  if (lines.at(-1) === "") lines.pop();
  if (!lines.length || lines.some((line) => !line.trim())) throw new Error("JSONL must contain one non-empty JSON object per line; blank records are rejected / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A JSONL \u0643\u0627\u0626\u0646 JSON \u063A\u064A\u0631 \u0641\u0627\u0631\u063A \u0641\u064A \u0643\u0644 \u0633\u0637\u0631\u061B \u062A\u064F\u0631\u0641\u0636 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0641\u0627\u0631\u063A\u0629");
  if (lines.length > 2e4) throw new Error("JSONL is limited to 20,000 records / JSONL \u0645\u062D\u062F\u0648\u062F \u0628\u064020000 \u0633\u062C\u0644");
  const records = lines.map((line, index) => {
    let value;
    try {
      value = JSON.parse(line);
    } catch {
      throw new Error(`Invalid JSON on record ${index + 1} / JSON \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0641\u064A \u0627\u0644\u0633\u062C\u0644 ${index + 1}`);
    }
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`Record ${index + 1} must be a JSON object / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0627\u0644\u0633\u062C\u0644 ${index + 1} \u0643\u0627\u0626\u0646 JSON`);
    return value;
  });
  const headers = [...new Set(records.flatMap((record) => Object.keys(record)))];
  if (!headers.length) throw new Error("JSONL objects must contain at least one field / \u064A\u062C\u0628 \u0623\u0646 \u062A\u062D\u062A\u0648\u064A \u0643\u0627\u0626\u0646\u0627\u062A JSONL \u0639\u0644\u0649 \u062D\u0642\u0644 \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");
  if (headers.length > 200) throw new Error("JSONL is limited to 200 columns / JSONL \u0645\u062D\u062F\u0648\u062F \u0628\u0640200 \u0639\u0645\u0648\u062F");
  const safeCell = (value) => {
    const raw2 = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
    return /^[\s]*[=+@]/.test(raw2) || /^[\s]*-[^\d]/.test(raw2) ? `'${raw2}` : raw2;
  };
  const csv = [headers, ...records.map((record) => headers.map((header) => safeCell(record[header])))].map((row) => row.map(csvQuote).join(",")).join("\r\n");
  if (csv.length > 1e6) throw new Error("CSV output exceeds 1,000,000 characters / \u062A\u062C\u0627\u0648\u0632 \u0646\u0627\u062A\u062C CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  return out([R("CSV output", csv, "\u0646\u0627\u062A\u062C CSV", true), R("Data records", String(records.length), "\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"), R("Columns", String(headers.length), "\u0627\u0644\u0623\u0639\u0645\u062F\u0629")], P2("Columns are the union of object keys in first-seen order; missing fields become empty cells, and nested values are JSON-encoded in a cell. Formula-like values are prefixed with an apostrophe to reduce spreadsheet injection risk. Limits: 1,000,000 input/output characters, 20,000 records, and 200 columns.", "\u062A\u062A\u0643\u0648\u0646 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0645\u0646 \u0627\u062A\u062D\u0627\u062F \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062A \u0628\u062A\u0631\u062A\u064A\u0628 \u0623\u0648\u0644 \u0638\u0647\u0648\u0631\u061B \u0648\u062A\u0635\u0628\u062D \u0627\u0644\u062D\u0642\u0648\u0644 \u0627\u0644\u063A\u0627\u0626\u0628\u0629 \u062E\u0644\u0627\u064A\u0627 \u0641\u0627\u0631\u063A\u0629\u060C \u0648\u062A\u064F\u062D\u0648\u0651\u0644 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u0625\u0644\u0649 JSON \u062F\u0627\u062E\u0644 \u0627\u0644\u062E\u0644\u064A\u0629. \u062A\u064F\u0633\u0628\u0642 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0628\u0639\u0644\u0627\u0645\u0629 \u0627\u0642\u062A\u0628\u0627\u0633 \u0645\u0641\u0631\u062F\u0629 \u0644\u062A\u0642\u0644\u064A\u0644 \u062E\u0637\u0631 \u062A\u0634\u063A\u064A\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0646\u0627\u062A\u062C\u060C \u064820000 \u0633\u062C\u0644\u060C \u0648200 \u0639\u0645\u0648\u062F."));
});
add("csv-select-columns", [
  text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }),
  text2("columns", "1-based column numbers, comma-separated", "\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0628\u062F\u0621\u064B\u0627 \u0645\u0646 1\u060C \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0641\u0648\u0627\u0635\u0644", "text"),
  select2("mode", "Selection mode", "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631", [{ value: "keep", label: L("Keep selected, in listed order", "\u0627\u0644\u0625\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0645\u062D\u062F\u062F \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u0643\u062A\u0648\u0628") }, { value: "remove", label: L("Remove selected, keep remaining order", "\u062D\u0630\u0641 \u0627\u0644\u0645\u062D\u062F\u062F \u0648\u0627\u0644\u0625\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0628\u0627\u0642\u064A") }])
], { text: "name,age,city\nAda,36,Cairo", columns: "3,1", mode: "keep" }, (v) => {
  const rows = parseBoundedCsv(req(v.text, "CSV"));
  if (!rows.length || !rows[0].length) throw new Error("CSV must contain at least one column / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A CSV \u0639\u0644\u0649 \u0639\u0645\u0648\u062F \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");
  const width = rows[0].length;
  if (rows.some((row) => row.length !== width)) throw new Error("Every CSV record must have the same number of columns / \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0637\u0627\u0628\u0642 \u0639\u062F\u062F \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0641\u064A \u0643\u0644 \u0633\u062C\u0644 CSV");
  const parts = req(v.columns, "columns").split(",").map((part) => part.trim());
  const indexes = parts.map(Number);
  if (parts.some((part) => !/^\d+$/.test(part)) || indexes.some((index) => !Number.isSafeInteger(index) || index < 1 || index > width) || new Set(indexes).size !== indexes.length) throw new Error(`Enter unique column numbers from 1 to ${width} / \u0623\u062F\u062E\u0644 \u0623\u0631\u0642\u0627\u0645 \u0623\u0639\u0645\u062F\u0629 \u0641\u0631\u064A\u062F\u0629 \u0645\u0646 1 \u0625\u0644\u0649 ${width}`);
  if (v.mode !== "keep" && v.mode !== "remove") throw new Error("Choose keep or remove / \u0627\u062E\u062A\u0631 \u0627\u0644\u0625\u0628\u0642\u0627\u0621 \u0623\u0648 \u0627\u0644\u062D\u0630\u0641");
  const chosen = v.mode === "keep" ? indexes.map((index) => index - 1) : Array.from({ length: width }, (_, index) => index).filter((index) => !indexes.includes(index + 1));
  if (!chosen.length) throw new Error("At least one output column must remain / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u0642\u0649 \u0639\u0645\u0648\u062F \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0641\u064A \u0627\u0644\u0646\u0627\u062A\u062C");
  const safeCell = (value) => {
    const trimmed = value.trimStart();
    const numeric = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed);
    return /^[=@]/.test(trimmed) || /^[+-]/.test(trimmed) && !numeric ? `'${value}` : value;
  };
  const csv = rows.map((row) => chosen.map((index) => csvQuote(safeCell(row[index] ?? ""))).join(",")).join("\r\n");
  if (csv.length > 1e6) throw new Error("CSV output exceeds 1,000,000 characters / \u062A\u062C\u0627\u0648\u0632 \u0646\u0627\u062A\u062C CSV \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  return out([R("Selected CSV columns", csv, "\u0623\u0639\u0645\u062F\u0629 CSV \u0627\u0644\u0645\u062D\u062F\u062F\u0629", true), R("Output columns", String(chosen.length), "\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0646\u0627\u062A\u062C")], P2("Columns are selected by 1-based position; keep mode also reorders them as listed. Rows must be rectangular. Formula-like cells are prefixed to reduce spreadsheet injection risk. Limits: 1,000,000 input/output characters, 20,000 records, and 200 columns.", "\u062A\u064F\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0628\u0623\u0631\u0642\u0627\u0645 \u062A\u0628\u062F\u0623 \u0645\u0646 1\u061B \u0648\u064A\u0639\u064A\u062F \u0648\u0636\u0639 \u0627\u0644\u0625\u0628\u0642\u0627\u0621 \u062A\u0631\u062A\u064A\u0628\u0647\u0627 \u062D\u0633\u0628 \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u0635\u0641\u0648\u0641 \u0645\u0633\u062A\u0637\u064A\u0644\u0629. \u062A\u064F\u0633\u0628\u0642 \u0627\u0644\u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0644\u062A\u0642\u0644\u064A\u0644 \u062E\u0637\u0631 \u062A\u0634\u063A\u064A\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0646\u0627\u062A\u062C\u060C \u064820000 \u0633\u062C\u0644\u060C \u0648200 \u0639\u0645\u0648\u062F."));
});
add("csv-pivot-table", [
  text2("text", "CSV input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 CSV (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 }),
  text2("rowColumn", "Row category column header", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0641\u0626\u0627\u062A \u0627\u0644\u0635\u0641\u0648\u0641", "text"),
  text2("columnColumn", "Column category column header", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0641\u0626\u0627\u062A \u0627\u0644\u0623\u0639\u0645\u062F\u0629", "text"),
  text2("valueColumn", "Numeric value column header", "\u0639\u0646\u0648\u0627\u0646 \u0639\u0645\u0648\u062F \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0631\u0642\u0645\u064A\u0629", "text")
], { text: "team,month,sales\nA,Jan,2\nA,Feb,4\nB,Jan,3", rowColumn: "team", columnColumn: "month", valueColumn: "sales" }, (v) => {
  const rows = parseBoundedCsv(req(v.text, "CSV"));
  if (rows.length < 2) throw new Error("CSV needs a header and at least one data row / CSV \u064A\u062D\u062A\u0627\u062C \u0639\u0646\u0648\u0627\u0646\u064B\u0627 \u0648\u0635\u0641 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u062D\u062F\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");
  const headers = rows[0].map((header) => header.trim());
  const normalized = /* @__PURE__ */ new Set();
  for (const header of headers) {
    const key = header.toLocaleLowerCase("en-US");
    if (!key || normalized.has(key)) throw new Error("CSV headers must be non-empty and unique, ignoring case / \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 CSV \u063A\u064A\u0631 \u0641\u0627\u0631\u063A\u0629 \u0648\u0641\u0631\u064A\u062F\u0629 \u0645\u0639 \u062A\u062C\u0627\u0647\u0644 \u062D\u0627\u0644\u0629 \u0627\u0644\u0623\u062D\u0631\u0641");
    normalized.add(key);
  }
  const columnIndex = (value, name) => {
    const index = headers.findIndex((header) => header.toLocaleLowerCase("en-US") === req(value, name).trim().toLocaleLowerCase("en-US"));
    if (index < 0) throw new Error(`Column ${JSON.stringify(value)} was not found / \u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0639\u0645\u0648\u062F ${JSON.stringify(value)}`);
    return index;
  };
  const rowIndex = columnIndex(v.rowColumn ?? "", "rowColumn");
  const pivotIndex = columnIndex(v.columnColumn ?? "", "columnColumn");
  const valueIndex = columnIndex(v.valueColumn ?? "", "valueColumn");
  if ((/* @__PURE__ */ new Set([rowIndex, pivotIndex, valueIndex])).size !== 3) throw new Error("Choose three different columns / \u0627\u062E\u062A\u0631 \u062B\u0644\u0627\u062B\u0629 \u0623\u0639\u0645\u062F\u0629 \u0645\u062E\u062A\u0644\u0641\u0629");
  const data = rows.slice(1);
  if (data.some((row) => row.length !== headers.length)) throw new Error("Every CSV record must match the header column count / \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0639\u062F\u062F \u0623\u0639\u0645\u062F\u0629 \u0643\u0644 \u0633\u062C\u0644 \u0639\u062F\u062F \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646");
  const rowKeys = [];
  const columnKeys = [];
  const rowSet = /* @__PURE__ */ new Set();
  const columnSet = /* @__PURE__ */ new Set();
  const totals = /* @__PURE__ */ new Map();
  const parsePivotNumber = (value, record) => {
    const raw2 = value.trim();
    const match = raw2.match(/^[+-]?(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:e[+-]?\d+)?$/i);
    if (!match) throw new Error(`Record ${record} has an invalid decimal value / \u064A\u062D\u062A\u0648\u064A \u0627\u0644\u0633\u062C\u0644 ${record} \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u0639\u0634\u0631\u064A\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629`);
    const digits = `${match[1] ?? ""}${match[2] ?? ""}${match[3] ?? ""}`;
    const significantDigits = digits.replace(/^0+/, "").replace(/0+$/, "").length;
    const number2 = Number(raw2);
    if (!Number.isFinite(number2) || number2 === 0 && /[1-9]/.test(digits) || Number.isInteger(number2) && !Number.isSafeInteger(number2) || significantDigits > 15) throw new Error(`Record ${record} exceeds the supported numeric range or 15 significant digits / \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0633\u062C\u0644 ${record} \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u062F\u0639\u0648\u0645 \u0623\u0648 15 \u0631\u0642\u0645\u064B\u0627 \u0645\u0647\u0645\u064B\u0627`);
    return number2;
  };
  for (const [index, row] of data.entries()) {
    const rowKey = row[rowIndex];
    const columnKey = row[pivotIndex];
    if (!rowSet.has(rowKey)) {
      rowSet.add(rowKey);
      rowKeys.push(rowKey);
    }
    if (!columnSet.has(columnKey)) {
      columnSet.add(columnKey);
      columnKeys.push(columnKey);
    }
    const value = parsePivotNumber(row[valueIndex], index + 2);
    const cells = totals.get(rowKey) ?? /* @__PURE__ */ new Map();
    const sum = (cells.get(columnKey) ?? 0) + value;
    if (!Number.isFinite(sum) || Number.isInteger(sum) && !Number.isSafeInteger(sum)) throw new Error(`Sum exceeds the supported numeric range at record ${index + 2} / \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u062F\u0639\u0648\u0645 \u0639\u0646\u062F \u0627\u0644\u0633\u062C\u0644 ${index + 2}`);
    cells.set(columnKey, sum);
    totals.set(rowKey, cells);
  }
  if (columnKeys.length + 1 > 200 || rowKeys.length * columnKeys.length > 2e4) throw new Error("Pivot output is limited to 20,000 data cells and 200 columns / \u0646\u0627\u062A\u062C \u0627\u0644\u062C\u062F\u0648\u0644 \u0627\u0644\u0645\u062D\u0648\u0631\u064A \u0645\u062D\u062F\u0648\u062F \u0628\u064020000 \u062E\u0644\u064A\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0648200 \u0639\u0645\u0648\u062F");
  const safeCell = (value) => {
    const trimmed = value.trimStart();
    const numeric = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed);
    return /^[=@]/.test(trimmed) || /^[+-]/.test(trimmed) && !numeric ? `'${value}` : value;
  };
  const output = [[headers[rowIndex], ...columnKeys], ...rowKeys.map((rowKey) => [rowKey, ...columnKeys.map((columnKey) => String(totals.get(rowKey)?.get(columnKey) ?? 0))])];
  const csv = output.map((row) => row.map((value) => csvQuote(safeCell(value))).join(",")).join("\r\n");
  if (csv.length > 1e6) throw new Error("Pivot CSV output exceeds 1,000,000 characters / \u062A\u062C\u0627\u0648\u0632 \u0646\u0627\u062A\u062C CSV \u0627\u0644\u0645\u062D\u0648\u0631\u064A \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641");
  return out([R("Pivot CSV", csv, "CSV \u0627\u0644\u062C\u062F\u0648\u0644 \u0627\u0644\u0645\u062D\u0648\u0631\u064A", true), R("Row categories", String(rowKeys.length), "\u0641\u0626\u0627\u062A \u0627\u0644\u0635\u0641\u0648\u0641"), R("Column categories", String(columnKeys.length), "\u0641\u0626\u0627\u062A \u0627\u0644\u0623\u0639\u0645\u062F\u0629")], P2("Builds a sum pivot from three distinct columns. Category order follows first appearance; missing pairs are zero. Numeric sums use JavaScript floating-point arithmetic. Formula-like labels are prefixed to reduce spreadsheet injection risk. Limits: 1,000,000 input/output characters, 20,000 input records, 20,000 pivot cells, and 200 output columns.", "\u064A\u0646\u0634\u0626 \u062C\u062F\u0648\u0644\u064B\u0627 \u0645\u062D\u0648\u0631\u064A\u064B\u0627 \u0644\u0644\u0645\u062C\u0645\u0648\u0639 \u0645\u0646 \u062B\u0644\u0627\u062B\u0629 \u0623\u0639\u0645\u062F\u0629 \u0645\u062E\u062A\u0644\u0641\u0629. \u064A\u062A\u0628\u0639 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0641\u0626\u0627\u062A \u0623\u0648\u0644 \u0638\u0647\u0648\u0631\u060C \u0648\u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0623\u0632\u0648\u0627\u062C \u063A\u064A\u0631 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629 \u0635\u0641\u0631\u064B\u0627. \u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062C\u0627\u0645\u064A\u0639 \u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u0639\u0627\u0626\u0645 \u0641\u064A JavaScript. \u062A\u064F\u0633\u0628\u0642 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0634\u0628\u064A\u0647\u0629 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0644\u062A\u0642\u0644\u064A\u0644 \u062E\u0637\u0631 \u062A\u0634\u063A\u064A\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0646\u0627\u062A\u062C\u060C \u064820000 \u0633\u062C\u0644 \u0625\u062F\u062E\u0627\u0644\u060C \u064820000 \u062E\u0644\u064A\u0629 \u0645\u062D\u0648\u0631\u064A\u0629\u060C \u0648200 \u0639\u0645\u0648\u062F \u0644\u0644\u0646\u0627\u062A\u062C."));
});
add("srt-to-vtt", [text2("text", "SRT input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 SRT (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 })], { text: "1\n00:00:01,000 --> 00:00:02,500\nHello" }, (v) => {
  const result = convertSrtToVtt(v.text ?? "");
  return out([R("WebVTT output", result.text, "\u0646\u0627\u062A\u062C WebVTT", true), R("Subtitle cues", String(result.cues), "\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u062A\u0631\u062C\u0645\u0629")], P2("Convert standard numbered SRT cues to WebVTT locally. Cue text and order are kept; timestamps are normalized, SRT cue numbers are removed, and line endings use LF. Limits: 1,000,000 input/output characters and 10,000 cues.", "\u062D\u0648\u0651\u0644 \u0645\u0642\u0627\u0637\u0639 SRT \u0627\u0644\u0645\u0631\u0642\u0645\u0629 \u0625\u0644\u0649 WebVTT \u0645\u062D\u0644\u064A\u064B\u0627. \u064A\u064F\u062D\u0641\u0638 \u0646\u0635 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u0642\u0627\u0637\u0639\u061B \u0648\u062A\u064F\u0648\u062D\u0651\u062F \u0635\u064A\u063A\u0629 \u0627\u0644\u062A\u0648\u0642\u064A\u062A \u0648\u062A\u064F\u062D\u0630\u0641 \u0623\u0631\u0642\u0627\u0645 SRT \u0648\u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0646\u0647\u0627\u064A\u0627\u062A \u0623\u0633\u0637\u0631 LF. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0646\u0627\u062A\u062C \u064810000 \u0645\u0642\u0637\u0639."));
});
add("vtt-to-srt", [text2("text", "WebVTT input (up to 1,000,000 characters)", "\u0625\u062F\u062E\u0627\u0644 WebVTT (\u062D\u062A\u0649 1000000 \u0645\u062D\u0631\u0641)", "textarea", { max: 1e6 })], { text: "WEBVTT\n\n00:00:01.000 --> 00:00:02.500\nHello" }, (v) => {
  const result = convertVttToSrt(v.text ?? "");
  return out([R("SRT output", result.text, "\u0646\u0627\u062A\u062C SRT", true), R("Subtitle cues", String(result.cues), "\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u062A\u0631\u062C\u0645\u0629"), R("Cue settings omitted", String(result.discardedSettings), "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0645\u062D\u0630\u0648\u0641\u0629"), R("Header metadata lines ignored", String(result.discardedHeaderLines), "\u0623\u0633\u0637\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u062A\u062C\u0627\u0647\u0644\u0629")], P2("Convert basic WebVTT cues to numbered SRT locally. Cue text and order are kept; numbering is regenerated, and WebVTT cue IDs/header metadata/settings have no SRT equivalent and are not retained. NOTE, STYLE, and REGION blocks are rejected. Limits: 1,000,000 input/output characters and 10,000 cues.", "\u062D\u0648\u0651\u0644 \u0645\u0642\u0627\u0637\u0639 WebVTT \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0625\u0644\u0649 SRT \u0645\u0631\u0642\u0645 \u0645\u062D\u0644\u064A\u064B\u0627. \u064A\u064F\u062D\u0641\u0638 \u0646\u0635 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0648\u064A\u064F\u0639\u0627\u062F \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062A\u0631\u0642\u064A\u0645\u061B \u0648\u0644\u0627 \u064A\u062D\u062A\u0641\u0638 SRT \u0628\u0645\u0639\u0631\u0651\u0641\u0627\u062A \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u0640WebVTT \u0644\u0639\u062F\u0645 \u0648\u062C\u0648\u062F \u0645\u0642\u0627\u0628\u0644 \u0644\u0647\u0627. \u062A\u064F\u0631\u0641\u0636 \u0643\u062A\u0644 NOTE \u0648STYLE \u0648REGION. \u0627\u0644\u062D\u062F\u0648\u062F: \u0645\u0644\u064A\u0648\u0646 \u0645\u062D\u0631\u0641 \u0644\u0644\u0625\u062F\u062E\u0627\u0644 \u0648\u0627\u0644\u0646\u0627\u062A\u062C \u064810000 \u0645\u0642\u0637\u0639."));
});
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
    const rows = parseCsv2(req(v.text, "CSV"));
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
    const rows = parseCsv2(req(v.text, "delimited rows"));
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
  } catch (error5) {
    if (error5 instanceof Error && error5.message.includes("does not exist")) throw error5;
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
function fail12(message) {
  throw new PdfToolInputError(message);
}
function asValues(values) {
  if (!values || typeof values !== "object" || Array.isArray(values)) fail12("values must be an object.");
  return values;
}
function stringValue(values, key, required = false) {
  const value = values[key];
  if (value === void 0 || value === null || value === "") {
    if (required) fail12(`${key} is required.`);
    return void 0;
  }
  if (typeof value !== "string") fail12(`${key} must be a string.`);
  return value;
}
function numberValue(values, keys, fallback) {
  for (const key of keys) {
    if (values[key] !== void 0) {
      const value = values[key];
      if (typeof value !== "number" || !Number.isFinite(value)) fail12(`${key} must be a finite number.`);
      return value;
    }
  }
  return fallback;
}
function integerValue(values, keys, fallback) {
  const value = numberValue(values, keys, fallback);
  if (value !== void 0 && (!Number.isInteger(value) || value < 1)) fail12(`${keys[0]} must be a positive integer.`);
  return value;
}
function boundedInteger(values, keys, fallback, maximum, label) {
  const value = integerValue(values, keys, fallback);
  if (value > maximum) fail12(`${label} must be no greater than ${maximum}.`);
  return value;
}
function decodeInput(values) {
  const encoded = stringValue(values, "file_base64", true);
  if (encoded.length > Math.ceil(MAX_PDF_BYTES / 3) * 4) fail12("PDF input must be 256 KiB (262144 bytes) or smaller.");
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded) || encoded.length % 4 !== 0) {
    fail12("file_base64 must be valid standard base64.");
  }
  let bytes;
  try {
    bytes = Buffer.from(encoded, "base64");
  } catch {
    fail12("file_base64 must be valid standard base64.");
  }
  if (!bytes.length) fail12("file_base64 must not be empty.");
  if (bytes.length > MAX_PDF_BYTES) fail12("PDF input must be 256 KiB (262144 bytes) or smaller.");
  if (bytes.subarray(0, 5).toString("ascii") !== "%PDF-") fail12("Input is not a PDF.");
  const inputName = stringValue(values, "file_name") ?? stringValue(values, "filename") ?? "document.pdf";
  return { bytes: new Uint8Array(bytes), inputName: inputName.replace(/[\\/]/g, "_") || "document.pdf" };
}
async function loadPdf(bytes) {
  try {
    const pdf = await PDFDocument.load(bytes, { throwOnInvalidObject: true, updateMetadata: false });
    if (pdf.isEncrypted) fail12("Encrypted PDFs are not supported.");
    if (pdf.getPageCount() < 1) fail12("PDF must contain at least one page.");
    if (pdf.getPageCount() > MAX_PDF_PAGES) fail12(`PDF must contain ${MAX_PDF_PAGES} pages or fewer.`);
    return pdf;
  } catch (error5) {
    if (error5 instanceof PdfToolInputError) throw error5;
    const message = error5 instanceof Error ? error5.message : "";
    if (/encrypt|password|encrypted/i.test(message)) fail12("Encrypted PDFs are not supported.");
    fail12("PDF is corrupted or could not be read.");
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
  if (bytes.byteLength > MAX_PDF_OUTPUT_BYTES) fail12("Generated PDF must be 1 MiB (1048576 bytes) or smaller.");
  return Buffer.from(bytes).toString("base64");
}
async function oneFile(pdf, name) {
  return { files: [{ name, mime_type: MIME_PDF, base64: await encodedPdf(pdf) }] };
}
function pageNumbers(values, key = "pages") {
  const raw2 = values[key];
  if (!Array.isArray(raw2) || raw2.length === 0) fail12(`${key} must be a non-empty array of 1-based page numbers.`);
  if (!raw2.every((n) => typeof n === "number" && Number.isInteger(n) && n >= 1)) fail12(`${key} must contain positive integer page numbers (1-based).`);
  return raw2;
}
function validatePages(pages, count, allowDuplicates = false) {
  if (pages.some((n) => n > count)) fail12(`Page number must be between 1 and ${count}.`);
  if (!allowDuplicates && new Set(pages).size !== pages.length) fail12("Page numbers must not contain duplicates.");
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
  if (typeof value !== "string" || !/^#[0-9a-f]{6}$/i.test(value)) fail12("color must be a hexadecimal #RRGGBB string.");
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
      if (!perFile) fail12("pages_per_file must be a positive integer.");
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
      if (remove.size >= count) fail12("At least one page must remain.");
      const keep = Array.from({ length: count }, (_, i) => i).filter((i) => !remove.has(i));
      return oneFile(await copyDocument(pdf, keep), outputName(inputName, "-deleted"));
    }
    case "pdf-reorder-pages": {
      const indices = validatePages(pageNumbers(values), count);
      if (indices.length !== count || new Set(indices).size !== count) fail12("pages must contain every page exactly once for reordering.");
      return oneFile(await copyDocument(pdf, indices), outputName(inputName, "-reordered"));
    }
    case "pdf-duplicate-pages": {
      const copies = boundedInteger(values, ["copies", "duplicate_count", "number_of_copies"], 2, 100, "copies");
      if (copies < 2) fail12("copies must be at least 2.");
      const order = Array.from({ length: count }, (_, page) => page);
      const repeated = Array.from({ length: copies }, () => order).flat();
      return oneFile(await copyDocument(pdf, repeated), outputName(inputName, "-duplicated"));
    }
    case "pdf-add-blank-pages": {
      const amount = integerValue(values, ["count", "blank_pages", "number_of_pages"]);
      if (!amount || amount > 100) fail12("count must be a positive integer no greater than 100.");
      const position = values.position ?? "end";
      if (position !== "start" && position !== "end") fail12("position must be start or end.");
      const out2 = await PDFDocument.create();
      const existing = await out2.copyPages(pdf, Array.from({ length: count }, (_, i) => i));
      if (position === "start") for (let i = 0; i < amount; i++) out2.addPage();
      existing.forEach((page) => out2.addPage(page));
      if (position === "end") for (let i = 0; i < amount; i++) out2.addPage();
      return oneFile(out2, outputName(inputName, "-blank-pages"));
    }
    case "pdf-edit-metadata": {
      const allowed2 = ["title", "author", "subject", "creator", "producer", "language"];
      for (const key of allowed2) if (values[key] !== void 0 && typeof values[key] !== "string") fail12(`${key} must be a string.`);
      if (values.keywords !== void 0 && (!Array.isArray(values.keywords) || !values.keywords.every((x) => typeof x === "string"))) fail12("keywords must be an array of strings.");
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
      const format2 = stringValue(values, "format") ?? "{n}";
      if (!format2.includes("{n}")) fail12("format must contain {n}.");
      const size = numberValue(values, ["font_size", "size"], 12);
      if (size <= 0 || size > 200) fail12("font_size must be greater than 0 and no greater than 200.");
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page, index) => {
        const text3 = format2.replaceAll("{n}", String(start + index));
        page.drawText(text3, { x: numberValue(values, ["x"], 36), y: numberValue(values, ["y"], 24), size, font, color: rgb(0, 0, 0) });
      });
      return oneFile(pdf, outputName(inputName, "-numbered"));
    }
    case "pdf-bates-numbering": {
      const prefix = stringValue(values, "prefix") ?? "";
      if (prefix.length > 80) fail12("prefix must be 80 characters or fewer.");
      const start = integerValue(values, ["start_at", "start_number"], 1);
      const digits = boundedInteger(values, ["digits", "minimum_digits"], 6, 20, "digits");
      const format2 = stringValue(values, "format") ?? "{prefix}{number}";
      if (!format2.includes("{number}")) fail12("format must contain {number}.");
      if (format2.length > 200) fail12("format must be 200 characters or fewer.");
      const size = numberValue(values, ["font_size", "size"], 10);
      if (size <= 0 || size > 200) fail12("font_size must be greater than 0 and no greater than 200.");
      const position = String(values.position ?? "bottom-right");
      if (!["bottom-right", "bottom-left", "top-right", "top-left", "center"].includes(position)) fail12("position is invalid.");
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page, index) => {
        const number2 = String(start + index).padStart(digits, "0");
        const text3 = format2.replaceAll("{prefix}", prefix).replaceAll("{number}", number2);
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
      if (text3.length > 500) fail12("text must be 500 characters or fewer.");
      const size = numberValue(values, ["font_size", "size"], 36);
      const opacity = numberValue(values, ["opacity"], 0.35);
      const angle = numberValue(values, ["rotation", "angle"], 45);
      if (size <= 0 || size > 300) fail12("font_size must be greater than 0 and no greater than 300.");
      if (opacity < 0 || opacity > 1) fail12("opacity must be between 0 and 1.");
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
      fail12(`Unsupported PDF tool: ${toolId}.`);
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
  description: toolId === "csv-chart" ? "Parse and validate CSV and return structured chart points and exclusion counts; no chart image is generated. API fields are limited to 50,000 characters." : `Run the existing deterministic BMO Tools operation ${toolId}; this does not call an AI model.`,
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
  output: { rows: "array of { label: { en, ar }, value, block? }", tool_note: "optional bilingual tool-specific note", ...toolId === "csv-chart" ? { chart: "kind, headers, points, exclusion counts and limits; histogram points contain bins" } : {} },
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
  } catch (error5) {
    if (/ERR_MODULE_NOT_FOUND|Cannot find package|node_modules|\n\s*at\s/i.test(error5 instanceof Error ? error5.message : "")) throw error5;
    throw new ToolInputError(error5 instanceof Error ? error5.message : "Input could not be processed.");
  }
}
async function runPdfApiTool(toolId, input) {
  const parsed = clientValuesInput.parse(input);
  try {
    const result = await runPdfTool(toolId, parsed.values);
    return { ...result, execution: "server", model_required: false, privacy_note: SERVER_PRIVACY_NOTE };
  } catch (error5) {
    if (error5 instanceof PdfToolInputError) throw new ToolInputError(error5.message);
    throw error5;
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
    } catch (error5) {
      if (error5 instanceof ToolInputError || error5 instanceof ToolServiceError) throw error5;
      if (error5 instanceof Error && error5.name === "AbortError") throw new ToolServiceError(504, "rate_source_timeout", "Currency reference-rate lookup timed out.");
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
  let chart;
  try {
    result = await spec.run(values, "en");
    if (toolId === "csv-chart") chart = buildCsvChartData({ text: values.text ?? "", delimiter: values.delimiter, chartType: values.chartType ?? "", xColumn: values.xColumn, yColumn: values.yColumn });
  } catch (error5) {
    const message = error5 instanceof Error ? error5.message : "";
    if (/ERR_MODULE_NOT_FOUND|Cannot find package|node_modules|\n\s*at\s/i.test(message)) throw error5;
    throw new ToolInputError(message || "Input could not be processed.");
  }
  const resultNote = result.note && result.note.en !== LOCAL_NOTE_EN && result.note.ar !== LOCAL_NOTE_AR ? result.note : void 0;
  return {
    rows: result.rows,
    ...resultNote ? { tool_note: resultNote } : {},
    ...chart ? { chart } : {},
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
  } catch (error5) {
    if (error5 instanceof z.ZodError) return respondError(res, 400, "invalid_input", "Input does not match this tool's schema.", id);
    if (error5 instanceof ToolInputError) return respondError(res, 400, "invalid_input", error5.message, id);
    if (error5 instanceof ToolServiceError) return respondError(res, error5.status, error5.code, error5.message, id);
    if (error5 instanceof SyntaxError) return respondError(res, 400, "invalid_json", "Request body must be valid JSON.", id);
    if (error5 instanceof Error && error5.message === "UNKNOWN_TOOL") return respondError(res, 404, "unsupported_tool", "Tool is not available.", id);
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
