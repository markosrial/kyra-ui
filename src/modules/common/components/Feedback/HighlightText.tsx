type HighlightTextProps = {
  highlightTxt?: string;
  text: string;
}

function HighlightText({ highlightTxt, text }: HighlightTextProps) {

  if (!highlightTxt) return <>{text}</>;

  return (
    <span
      dangerouslySetInnerHTML={{ __html: highlightTxt }}
      className="highlight-text"
    />
  );
}

export default HighlightText;