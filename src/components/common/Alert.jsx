import './Alert.css';

/**
 * Feedback message box.
 * @param {'error'|'success'|'info'} type
 */
function Alert({ type = 'info', children }) {
  if (!children) return null;
  return (
    <div className={`alert alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}

export default Alert;
