import { useEffect, useState } from "react";
import { Button } from "rsuite";
import { useDispatch, useSelector } from "react-redux";
import { RotatingLines } from "react-loader-spinner";
import DeleteModal from "../../components/DeleteModalNew/DeleteModalNew";
import UmkModalForm from "../../components/UmkModelForm/UmkModalForm";
import UmkTable from "../../Tables/UmkTable/UmkTable";
import { getUmk } from "../../redux/slices/umkSlice";


export default function UmkAdminPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(s => s.umkReducer);

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(getUmk());
  }, [dispatch]);

  console.log(items);

  const handleAdd = () => {
    setEditItem(null);
    setModalOpen(true);
  };

  const handleEdit = (row) => {
    setEditItem(row);
    setModalOpen(true);
  };

  return (
    <div className="adminStaff">
      <div className="adminStaffHeader">
        <h3>УМК</h3>
        <Button color="#3498ff" appearance="ghost" onClick={handleAdd}>
          + Добавить материал
        </Button>
      </div>

      {loading ? (
        <div className="center">
          <RotatingLines strokeColor="grey" width="60" />
          <p>Загрузка...</p>
        </div>
      ) : error ? (
        <h3>{error}</h3>
      ) : (
        <UmkTable
          data={items}
          onEdit={handleEdit}
          onDelete={(row) => setDeleteTarget(row)}
        />
      )}

      <UmkModalForm
        open={modalOpen}
        onClose={() => { setEditItem(null); setModalOpen(false); }}
        data={editItem}
      />

      {deleteTarget && (
        <DeleteModal
          open={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          id={deleteTarget.id}
          deleteFunc={deleteUmk}
          refreshFunc={getUmk}
        />
      )}
    </div>
  );
}