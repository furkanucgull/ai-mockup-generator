type Props = {
    file: File;
};

function ImagePreview({ file }: Props) {
    return (
        <div style={{ marginTop: 20 }}>
            <p>{file.name}</p>
            <img
                src={URL.createObjectURL(file)}
                alt="preview"
                width={300}
            />
        </div>
    );
}

export default ImagePreview;
