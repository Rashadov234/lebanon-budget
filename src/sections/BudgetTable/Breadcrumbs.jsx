import { Fragment } from 'react';
import { useI18n } from '../../components/I18nProvider.jsx';
import { getAncestry } from './tableData.js';

/** Back button and the path from the whole budget to the open line. */
export default function Breadcrumbs({ ref, node, onOpen }) {
  const { t, name } = useI18n();
  const ancestry = getAncestry(node);
  // The whole budget has no name in the data, so it gets one from the language file.
  const nodeName = (ancestor) => (ancestor.parent ? name(ancestor.name) : t('budgetTable.root'));

  return (
    <div className="breadcrumbs" ref={ref}>
      {node.parent && (
        <button type="button" className="breadcrumbs__back" onClick={() => onOpen(node.parent)}>
          {t('budgetTable.back')}
        </button>
      )}
      {ancestry.map((ancestor, index) => (
        <Fragment key={index}>
          {index > 0 && <span className="note">{t('common.crumbSeparator')}</span>}
          {ancestor === node ? (
            <span className="breadcrumbs__current">{nodeName(ancestor)}</span>
          ) : (
            <button type="button" className="breadcrumbs__link" onClick={() => onOpen(ancestor)}>
              {nodeName(ancestor)}
            </button>
          )}
        </Fragment>
      ))}
    </div>
  );
}
