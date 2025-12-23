type Props = {
    onClick: () => void;
    mockupType: string;
};

function GenerateButton({ onClick, mockupType }: Props) {
    return <button disabled={!mockupType} className="border p-2" onClick={onClick}>{mockupType ? "Generate Mockup" : "Select mockup type"}
    </button>;
}

export default GenerateButton;
