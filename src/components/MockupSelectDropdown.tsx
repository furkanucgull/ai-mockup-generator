
type Props = {
    mockupType: string;
    setMockupType: React.Dispatch<React.SetStateAction<string>>;
};

const MockupSelectDropdown = ({ mockupType, setMockupType }: Props) => {
    //const [mockupType, setMockupType] = useState<string>("");
    const optionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setMockupType(e.target.value);

    };

    return (
        <div className="flex gap-1">
            <label htmlFor="mockups"> Mockups types</label>
            <select value={mockupType} onChange={optionChange}>
                <option value="" disabled>
                    Choose a mockup style
                </option>
                <option value="living_room_table">Living room coffee table</option>
                <option value="wall_canvas">Wall canvas mockup</option>
                <option value="paper_closeup">Paper size close-up</option>
            </select>
        </div >
    );
};

export default MockupSelectDropdown;