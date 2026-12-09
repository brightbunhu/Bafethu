import { Link } from 'react-router-dom';

function Breadcrumbs({ items = [], tone = 'light' }) {
  if (!items.length) {
    return null;
  }

  return (
    <nav className={`breadcrumbs breadcrumbs-${tone}`} aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.path}-${item.name}`}>
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <>
                  <Link to={item.path}>{item.name}</Link>
                  <span className="breadcrumb-separator" aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
