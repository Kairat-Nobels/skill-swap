import React from 'react'
import { Modal, Button } from 'rsuite'
import 'rsuite/dist/rsuite.min.css'

const DeleteModal = ({ onDelete, open, onClose }) => {
  const handleDelete = async () => {
    await onDelete()
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} size="xs">
      <Modal.Header>
        <Modal.Title>Удалить</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        Вы уверены, что хотите удалить это?
      </Modal.Body>

      <Modal.Footer>
        <Button onClick={handleDelete} appearance="primary" color="red">
          Удалить
        </Button>

        <Button onClick={onClose} appearance="subtle">
          Отмена
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default DeleteModal
