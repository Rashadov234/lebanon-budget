import { Fragment } from 'react';
import { getAncestry } from './tableData.js';

/** Back button and the path from the whole budget to the open line. */
export default function Breadcrumbs({ ref, node, onOpen }) {
  const ancestry = getAncestry(node);

  return (
    <div className="breadcrumbs" ref={ref}>
      {node.parent && (
        <button type="button" className="breadcrumbs__back" onClick={() => onOpen(node.parent)}>
          ← Back
        </button>
      )}
      {ancestry.map((ancestor, index) => (
        <Fragment key={index}>
          {index > 0 && <span className="note">›</span>}
          {ancestor === node ? (
            <span className="breadcrumbs__current">{ancestor.name.en}</span>
          ) : (
            <button type="button" className="breadcrumbs__link" onClick={() => onOpen(ancestor)}>
              {ancestor.name.en}
            </button>
          )}
        </Fragment>
      ))}
    </div>
  );
}
