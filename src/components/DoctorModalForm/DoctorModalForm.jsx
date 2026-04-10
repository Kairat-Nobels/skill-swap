import React, { useEffect, useState, useRef, useMemo } from "react";
import { Modal, Button, Form, Schema, Uploader, Input } from "rsuite";
import { useDispatch, useSelector } from "react-redux";
import { createDoctor, updateDoctor } from "../../redux/slices/doctorsSlice";
import { toast } from "react-toastify";

const { StringType } = Schema.Types;

const baseModel = Schema.Model({
  name: StringType().isRequired("Укажите имя"),
  subject: StringType().isRequired("Укажите предмет"),
  education: StringType().isRequired("Укажите образование"),
  experience: StringType().isRequired("Укажите опыт"),
  about: StringType().isRequired("Укажите описание"),
  login: StringType().isRequired("Укажите логин"),
  // password будем валидировать вручную (условно)
});

const Textarea = React.forwardRef((props, ref) => <Input {...props} as="textarea" ref={ref} />);

const DoctorModalForm = ({ open, onClose, doctorData }) => {
  const dispatch = useDispatch();
  const formRef = useRef();

  // чтобы проверять уникальность логина
  const { doctors } = useSelector((state) => state.doctorsReducer);

  const [formValue, setFormValue] = useState({});
  const [imgUrl, setImgUrl] = useState("");

  useEffect(() => {
    if (doctorData) {
      setFormValue({
        name: doctorData.name || "",
        subject: doctorData.subject || "",
        education: doctorData.education || "",
        experience: doctorData.experience || "",
        about: doctorData.about || "",
        login: doctorData.login || "",
        password: "", // при редактировании пусто => не меняем
      });
      setImgUrl(doctorData.img || "");
    } else {
      setFormValue({
        name: "",
        subject: "",
        education: "",
        experience: "",
        about: "",
        login: "",
        password: "",
      });
      setImgUrl("");
    }
  }, [doctorData]);

  const isCreate = !doctorData;

  const loginTaken = useMemo(() => {
    const currentLogin = String(formValue.login || "").trim().toLowerCase();
    if (!currentLogin) return false;

    return doctors.some(d => {
      if (!d.login) return false;
      const same = String(d.login).trim().toLowerCase() === currentLogin;
      const notSelf = doctorData ? d.id !== doctorData.id : true;
      return same && notSelf;
    });
  }, [doctors, formValue.login, doctorData]);

  const handleSubmit = () => {
    if (!formRef.current.check()) return;

    if (loginTaken) {
      toast.error("Этот логин уже занят");
      return;
    }

    if (isCreate && !String(formValue.password || "").trim()) {
      toast.error("Укажите пароль");
      return;
    }

    // payload без пустого password при редактировании
    const payload = {
      name: formValue.name,
      subject: formValue.subject,
      education: formValue.education,
      experience: formValue.experience,
      about: formValue.about,
      img: imgUrl,
      login: String(formValue.login || "").trim(),
      ...(String(formValue.password || "").trim()
        ? { password: String(formValue.password).trim() }
        : {}),
    };

    if (doctorData) {
      dispatch(updateDoctor({ id: doctorData.id, updatedData: payload }));
    } else {
      dispatch(createDoctor(payload));
    }

    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} size="md" className="doctor-modal">
      <Modal.Header>
        <Modal.Title>{doctorData ? "Редактировать учителя" : "Добавить учителя"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="doctor-modal__img">
          {imgUrl && (
            <img src={imgUrl} alt="teacher" style={{ width: "100%", borderRadius: 8 }} />
          )}

          <Uploader
            action="https://cb78bf6d31726098.mokky.dev/uploads"
            name="file"
            autoUpload
            style={{ marginTop: '15px' }}
            fileListVisible={false}
            onSuccess={(res) => {
              const url = res?.url;
              if (url) setImgUrl(url);
            }}
          >
            <Button appearance="ghost">Загрузить фото</Button>
          </Uploader>

          <Input
            placeholder="Или вставьте ссылку на изображение"
            value={imgUrl}
            onChange={setImgUrl}
            style={{ marginTop: 10 }}
          />
        </div>

        <Form
          ref={formRef}
          model={baseModel}
          formValue={formValue}
          onChange={setFormValue}
          fluid
          className="doctor-modal__form"
        >
          {/* Аккаунт */}
          <Form.Group>
            <Form.ControlLabel>Логин (для входа):</Form.ControlLabel>
            <Form.Control name="login" />
            {loginTaken ? (
              <div style={{ marginTop: 6, color: "rgb(210 54 54)", fontSize: 12 }}>
                Такой логин уже используется
              </div>
            ) : null}
          </Form.Group>

          <Form.Group>
            <Form.ControlLabel>
              Пароль {isCreate ? "(обязательно)" : "(оставь пустым, если не менять)"}
            </Form.ControlLabel>
            <Form.Control name="password" type="password" autoComplete="new-password" />
          </Form.Group>

          {/* Профиль */}
          <Form.Group>
            <Form.ControlLabel>ФИО:</Form.ControlLabel>
            <Form.Control name="name" />
          </Form.Group>

          <Form.Group>
            <Form.ControlLabel>Предмет:</Form.ControlLabel>
            <Form.Control name="subject" />
          </Form.Group>

          <Form.Group>
            <Form.ControlLabel>Образование:</Form.ControlLabel>
            <Form.Control name="education" />
          </Form.Group>

          <Form.Group>
            <Form.ControlLabel>Опыт:</Form.ControlLabel>
            <Form.Control name="experience" />
          </Form.Group>

          <Form.Group className="doctor-modal__textarea">
            <Form.ControlLabel>О преподавателе:</Form.ControlLabel>
            <Form.Control name="about" accepter={Textarea} rows={3} />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          appearance="primary"
          onClick={handleSubmit}
          disabled={
            !formValue.name || !formValue.subject || !formValue.education ||
            !formValue.experience || !formValue.about || !formValue.login ||
            (isCreate && !formValue.password) || loginTaken
          }
        >
          {doctorData ? "Сохранить изменения" : "Добавить учителя"}
        </Button>

        <Button onClick={onClose} appearance="subtle">Отмена</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DoctorModalForm;