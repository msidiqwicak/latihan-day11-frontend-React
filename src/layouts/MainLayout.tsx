import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <div className="app">
      <header className="header">My Profile</header>
      <br />
      <br />
        <h4>Welcome</h4>
        <main className="main">{children}</main>
      <footer className="footer">Thank You</footer>
    </div>
  );
}
