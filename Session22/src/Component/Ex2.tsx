import { Form } from 'react-bootstrap';
import InputGroup from 'react-bootstrap/InputGroup';

 function Ex2() {
  return (
    <div>
        <br />
        <InputGroup size="lg">
        <InputGroup.Text id="inputGroup-sizing-lg">Input cỡ lớn</InputGroup.Text>
        <Form.Control
          aria-label="Large"
          aria-describedby="inputGroup-sizing-sm"
        />
      </InputGroup>

      <br />
      <InputGroup className="mb-3">
        <InputGroup.Text id="inputGroup-sizing-default">
          Input cỡ trung bình
        </InputGroup.Text>
        <Form.Control
          aria-label="Default"
          aria-describedby="inputGroup-sizing-default"
        />
      </InputGroup>
      <br />
        <InputGroup size="sm" className="mb-3">
        <InputGroup.Text id="inputGroup-sizing-sm">Input cỡ bé</InputGroup.Text>
        <Form.Control
          aria-label="Small"
          aria-describedby="inputGroup-sizing-sm"
        />
      </InputGroup>
      </div>
  )
}export default Ex2
