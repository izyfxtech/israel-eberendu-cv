import type { SVGProps } from "react";

// lucide-react removed brand/logo icons (Github, Linkedin) from its exports.
// These are small local replacements so we don't need to add a whole extra
// icon package for two glyphs.

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.833.091-.647.35-1.088.636-1.339-2.221-.253-4.556-1.114-4.556-4.957 0-1.095.39-1.99 1.029-2.691-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.028A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.338 1.909-1.297 2.747-1.028 2.747-1.028.546 1.378.203 2.397.1 2.65.64.7 1.028 1.596 1.028 2.69 0 3.854-2.339 4.701-4.567 4.949.359.31.678.921.678 1.856 0 1.34-.012 2.42-.012 2.75 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.5 8.75h3.4V21h-3.4V8.75Zm6.06 0h3.26v1.68h.05c.454-.86 1.563-1.77 3.216-1.77 3.44 0 4.075 2.264 4.075 5.21V21h-3.4v-5.51c0-1.314-.024-3.006-1.833-3.006-1.834 0-2.115 1.432-2.115 2.911V21h-3.394V8.75Z" />
    </svg>
  );
}
