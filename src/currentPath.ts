let buildPath = "/";

/** The build step has no address bar, so it says which page it is writing. */
export const setBuildPath = (path: string) => {
  buildPath = path;
};

export const currentPath = () => (typeof window === "undefined" ? buildPath : window.location.pathname);
