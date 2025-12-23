type Props = {
    onClick: () => void;
    mockupType: string;
    disabledReason?: string;
    loading?: boolean;
};


function GenerateButton({
    onClick,
    mockupType,
    disabledReason,
    loading,
}: Props) {
    const isDisabled = !mockupType || loading;

    return (
        <button
            disabled={isDisabled}
            title={isDisabled ? disabledReason : ""}
            onClick={onClick}
            className={`border p-2 rounded-xl transition
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"}
      `}
        >
            {loading ? "Generating..." : "Generate Mockup"}
        </button>
    );
}


export default GenerateButton;
