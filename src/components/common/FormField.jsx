/**
 * Labelled input with an inline error message (accessible via aria-describedby).
 * Pass `as="select"` or `as="textarea"` to render other field types.
 */
function FormField({ id, label, error, as: Element = 'input', children, ...inputProps }) {
  const errorId = `${id}-error`;

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <Element
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      >
        {children}
      </Element>
      {error && (
        <p id={errorId} className="form-field__error">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
