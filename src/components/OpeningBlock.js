const OpeningBlock = ({ opening }) => (
  <div className="opening-block">
    <h3>Opening</h3>
    {opening ? <div>{opening.eco}</div> : <div>No opening available</div>}
  </div>
);
export default OpeningBlock;
