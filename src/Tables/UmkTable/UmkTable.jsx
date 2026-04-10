import { Table, Button, Whisper, Tooltip } from "rsuite";
import { MdEdit, MdDeleteOutline } from "react-icons/md";

const UmkTable = ({ data, onEdit, onDelete }) => {
  return (
    <Table bordered cellBordered data={data} autoHeight wordWrap="break-word">
      <Table.Column width={70} align="center">
        <Table.HeaderCell>ID</Table.HeaderCell>
        <Table.Cell dataKey="id" />
      </Table.Column>

      <Table.Column flexGrow={1}>
        <Table.HeaderCell>Название</Table.HeaderCell>
        <Table.Cell dataKey="title" />
      </Table.Column>

      <Table.Column width={160}>
        <Table.HeaderCell>Предмет</Table.HeaderCell>
        <Table.Cell dataKey="subject" />
      </Table.Column>

      <Table.Column width={110} align="center">
        <Table.HeaderCell>Класс</Table.HeaderCell>
        <Table.Cell>
          {(rowData) => rowData.grade ? `${rowData.grade}` : "-"}
        </Table.Cell>
      </Table.Column>

      <Table.Column width={160}>
        <Table.HeaderCell>Дата</Table.HeaderCell>
        <Table.Cell>
          {(rowData) => rowData.createdAt ? new Date(rowData.createdAt).toLocaleDateString() : "-"}
        </Table.Cell>
      </Table.Column>

      <Table.Column width={110} align="center">
        <Table.HeaderCell>Ссылка</Table.HeaderCell>
        <Table.Cell>
          {(rowData) => rowData.url ? (
            <a href={rowData.url} target="_blank" rel="noreferrer">Открыть</a>
          ) : "-"}
        </Table.Cell>
      </Table.Column>

      <Table.Column width={120} align="center" fixed="right">
        <Table.HeaderCell>Действия</Table.HeaderCell>
        <Table.Cell>
          {(rowData) => (
            <div className="actionButtons">
              <Whisper placement="top" trigger="hover" speaker={<Tooltip>Редактировать</Tooltip>}>
                <Button onClick={() => onEdit(rowData)} appearance="subtle">
                  <MdEdit color="#1caf68" size={20} />
                </Button>
              </Whisper>

              <Whisper placement="top" trigger="hover" speaker={<Tooltip>Удалить</Tooltip>}>
                <Button onClick={() => onDelete(rowData)} appearance="subtle">
                  <MdDeleteOutline color="rgb(210 54 54)" size={20} />
                </Button>
              </Whisper>
            </div>
          )}
        </Table.Cell>
      </Table.Column>
    </Table>
  );
};

export default UmkTable;