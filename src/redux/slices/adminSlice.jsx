import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { adminApi, employersApi } from "../../api/api";

export const loginAdmin = createAsyncThunk(
    "admin/login",
    async ({ login, password }, { rejectWithValue }) => {
        try {
            const l = String(login || "").trim();
            const p = String(password || "").trim();

            // 1) Админ
            const resAdmin = await fetch(adminApi);
            if (!resAdmin.ok) throw new Error(`Error: ${resAdmin.status}`);
            const admins = await resAdmin.json();

            const isAdmin = admins.find(
                (u) => String(u.login).trim() === l && String(u.password).trim() === p
            );

            if (isAdmin) {
                toast.success("Успешный вход (админ)");
                localStorage.setItem("admin", "true");      // чтобы твоя админка работала как раньше
                localStorage.setItem("authRole", "admin");  // новое
                localStorage.removeItem("teacherId");
                return { role: "admin" };
            }

            // 2) Учитель
            const resTeachers = await fetch(employersApi);
            if (!resTeachers.ok) throw new Error(`Error: ${resTeachers.status}`);
            const teachers = await resTeachers.json();

            const teacher = teachers.find(
                (t) =>
                    String(t.login || "").trim() === l &&
                    String(t.password || "").trim() === p
            );

            if (teacher) {
                toast.success("Успешный вход (учитель)");
                localStorage.removeItem("admin");
                localStorage.setItem("authRole", "teacher");
                localStorage.setItem("teacherId", String(teacher.id));
                return { role: "teacher", teacherId: teacher.id };
            }

            toast.error("Неверный логин или пароль");
            return rejectWithValue("Неверные данные");
        } catch (err) {
            toast.error("Ошибка сервера");
            return rejectWithValue(err.message);
        }
    }
);

export const outAdmin = createAsyncThunk("admin/logout", async () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("authRole");
    localStorage.removeItem("teacherId");
    toast.success("Вы вышли из системы");
    return false;
});

const adminSlice = createSlice({
    name: "admin",
    initialState: {
        valid: localStorage.getItem("admin") === "true",
        role: localStorage.getItem("authRole") || null,
        teacherId: localStorage.getItem("teacherId") || null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginAdmin.fulfilled, (state, action) => {
                state.valid = action.payload?.role === "admin";
                state.role = action.payload?.role || null;
                state.teacherId = action.payload?.teacherId ? String(action.payload.teacherId) : null;
            })
            .addCase(loginAdmin.rejected, (state) => {
                state.valid = false;
            })
            .addCase(outAdmin.fulfilled, (state) => {
                state.valid = false;
                state.role = null;
                state.teacherId = null;
            });
    },
});

export default adminSlice.reducer;
