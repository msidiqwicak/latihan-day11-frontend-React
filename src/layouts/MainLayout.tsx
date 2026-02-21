import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <div className="app">
      <header>
        <nav className="navigation">
          <div className="myProfile">My Profile</div>

          <ul className="navigation-links">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </nav>
      </header>
      <br />
      <br />
      
      <main className="main">{children}</main>
      <footer className="footer">Thank You</footer>
    </div>
  );
}
