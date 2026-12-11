import { Link } from 'react-router-dom';
import { isExternal } from '../content/store';

/** Router link for internal paths ("/about"), normal link for full URLs. */
export default function SmartLink({ to, children, ...rest }) {
  if (isExternal(to)) {
    const newTab = /^https?:/i.test(to);
    return (
      <a href={to} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return <Link to={to || '/'} {...rest}>{children}</Link>;
}
