/**
 * Options for `FileSystemService.replaceInFiles`
 */
export type ReplaceInFilesOptions = {
  /** The string to search for */
  searchString: string;
  /** The string to replace it with */
  replaceString: string;
  /** The root directory to search in */
  rootPath: string;
  /** Array of glob-like patterns to include (defaults to all files) */
  includePatterns?: string[];
  /** Array of glob-like patterns to exclude (defaults to common ignore patterns) */
  excludePatterns?: string[];
  /** Whether to also replace URL-encoded versions of the strings */
  includeUrlEncoded?: boolean;
  /** If true, only shows what would be changed without making changes */
  dryRun?: boolean;
};
