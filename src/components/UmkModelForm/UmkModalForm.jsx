import { Modal, Button, Form, Schema, Input } from "rsuite";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { createUmk, updateUmk } from "../../redux/slices/umkSlice";

const { StringType, NumberType } = Schema.Types;

const model = Schema.Model({
  title: StringType().isRequired("Укажите название"),
  subject: StringType().isRequired("Укажите предмет"),
  grade: NumberType().isRequired("Укажите класс").range(1, 11, "Класс 1–11"),
  url: StringType().isRequired("Укажите ссылку"),
  description: StringType(),
});

const Textarea = (props) => <Input {...props} as="textarea" />;

export default function UmkModalForm({ open, onClose, data }) {
  const dispatch = useDispatch();
  const formRef = useRef();
  const [formValue, setFormValue] = useState({
    title: "",
    subject: "",
    grade: 1,
    url: "",
    description: "",
  });

  useEffect(() => {
    if (data) {
      setFormValue({
        title: data.title || "",
        subject: data.subject || "",
        grade: Number(data.grade || 1),
        url: data.url || "",
        description: data.description || "",
      });
    } else {
      setFormValue({ title: "", subject: "", grade: 1, url: "", description: "" });
    }
  }, [data]);

  const handleSubmit = () => {
    if (!formRef.current.check()) return;

    if (data) {
      dispatch(updateUmk({ id: data.id, updatedData: formValue }));
    } else {
      dispatch(createUmk(formValue));
    }

    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} size="sm">
      <Modal.Header>
        <Modal.Title>{data ? "Редактировать материал" : "Добавить материал"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form
          ref={formRef}
          model={model}
          formValue={formValue}
          onChange={setFormValue}
          fluid
        >
          <Form.Group style={{ width: '100%' }}>
            <Form.ControlLabel style={{ width: '200px' }}>Название</Form.ControlLabel>
            <Form.Control name="title" />
          </Form.Group>

          <Form.Group style={{ width: '100%' }}>
            <Form.ControlLabel style={{ width: '200px' }}>Предмет</Form.ControlLabel>
            <Form.Control name="subject" />
          </Form.Group>

          <Form.Group style={{ width: '100%' }}>
            <Form.ControlLabel style={{ width: '200px' }}>Класс (1–11)</Form.ControlLabel>
            <Form.Control name="grade" type="number" />
          </Form.Group>

          <Form.Group style={{ width: '100%' }}>
            <Form.ControlLabel style={{ width: '200px' }}>Ссылка (PDF / YouTube / Drive)</Form.ControlLabel>
            <Form.Control name="url" />
          </Form.Group>

          <Form.Group style={{ width: '100%' }}>
            <Form.ControlLabel style={{ width: '200px' }}>Описание (необязательно)</Form.ControlLabel>
            <Form.Control name="description" accepter={Textarea} rows={3} />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button appearance="primary" onClick={handleSubmit}>
          {data ? "Сохранить" : "Добавить"}
        </Button>
        <Button appearance="subtle" onClick={onClose}>Отмена</Button>
      </Modal.Footer>
    </Modal>
  );
}