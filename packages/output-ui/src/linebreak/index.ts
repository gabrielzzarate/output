// The Knuth-Plass building blocks, for laying out text yourself. The main entry
// uses them internally but does not export them.
export {
  breakLines,
  breakParagraph,
  box,
  glue,
  penalty,
  INFINITY,
  type Item,
  type Box,
  type Glue,
  type Penalty,
  type Break,
  type BreakOptions,
} from "./knuth-plass";
