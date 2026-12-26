const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{children}</svg>
);

export const MenuIcon = () => <Icon><path d="M4 8h16M4 16h16" /></Icon>;
export const CloseIcon = () => <Icon><path d="M5 5l14 14M19 5L5 19" /></Icon>;
export const SearchIcon = () => <Icon><circle cx="11" cy="11" r="6" /><path d="M16 16l5 5" /></Icon>;
export const BagIcon = () => <Icon><path d="M5 8h14l1 13H4L5 8zM9 8V6a3 3 0 016 0v2" /></Icon>;
export const ChatIcon = () => (
  <Icon>
    <path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1112 20.5a8.6 8.6 0 01-4.1-1z" />
    <path d="M8.5 8c0 4 3.5 7.5 7.5 7.5l.5-2-2.3-1-1 1c-1.3-.6-2.2-1.5-2.7-2.7l1-1-1-2.3z" />
  </Icon>
);
