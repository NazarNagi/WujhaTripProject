import Button from './PrimaryButton';
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="logo" aria-hidden>W</span>
        <div>
          <p className="title">ProtoTypeWujha</p>
          <p className="subtitle">Prototype faster, iterate smarter</p>
        </div>
      </div>
      <Button label="Get Started" onClick={() => {}} />
    </header>
  );
}

export default Header;
