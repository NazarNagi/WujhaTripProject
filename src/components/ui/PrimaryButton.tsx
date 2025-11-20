import './PrimaryButton.css';

type PrimaryButtonProps = {
  label: string;
  onClick: () => void;
};

function PrimaryButton({ label, onClick }: PrimaryButtonProps) {
  return (
    <button type="button" className="primary-button" onClick={onClick}>
      {label}
    </button>
  );
}

export default PrimaryButton;
