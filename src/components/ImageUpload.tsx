type Props = {
    onSelect: (file: File) => void;
};

function ImageUpload({ onSelect }: Props) {
    return (
        <input
            type="file"
            accept="image/*"
            onChange={(e) => {
                const selected = e.target.files?.[0];
                if (selected) onSelect(selected);
            }}
        />
    );
}

export default ImageUpload;
