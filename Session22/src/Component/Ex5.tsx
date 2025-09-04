import Alert from 'react-bootstrap/Alert';


export default function Ex5() {
  return (
    <div>  <>
      {[
        'primary',
        'secondary',
        'success',

      ].map((variant) => (
        <Alert key={variant} variant={variant}>
          This is a {variant} alert—check it out!
        </Alert>
      ))}
    </></div>
  )
}
