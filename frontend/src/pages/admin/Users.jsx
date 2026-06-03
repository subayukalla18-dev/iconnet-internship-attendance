/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState, useCallback } from "react";
import API from "../../services/api";
import { Trash2, X, ShieldCheck, ShieldX } from "lucide-react";
import toast from "react-hot-toast";

function Users() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  // EDIT STATE
  const [selectedUser, setSelectedUser] = useState(null);

  // CONFIRM MODAL
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    type: "",
    user: null,
  });

  const [form, setForm] = useState({
    name: "",
    npm: "",
    university: "",
  });

  const [loading, setLoading] = useState(false);

  const perPage = 8;

  // =========================
  // FETCH USERS
  // =========================
  const fetchUsers = useCallback(async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log("FETCH USERS ERROR:", err);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // =========================
  // OPEN CONFIRM MODAL
  // =========================
  const openConfirm = (type, user) => {
    setConfirmModal({
      open: true,
      type,
      user,
    });
  };

  // =========================
  // CLOSE CONFIRM MODAL
  // =========================
  const closeConfirm = () => {
    setConfirmModal({
      open: false,
      type: "",
      user: null,
    });
  };

  // =========================
  // DELETE USER
  // =========================
  const deleteUser = async (id) => {
    try {
      setLoading(true);

      await API.delete(`/users/${id}`);

      toast.success("User berhasil dihapus");

      fetchUsers();

      closeConfirm();
    } catch (err) {
      console.log("DELETE ERROR:", err);

      toast.error("Gagal hapus user");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // MAKE ADMIN
  // =========================
  const makeAdmin = async (id) => {
    try {
      setLoading(true);

      await API.patch(`/users/${id}/make-admin`);

      toast.success("User jadi admin");

      fetchUsers();

      closeConfirm();
    } catch (err) {
      console.log("MAKE ADMIN ERROR:", err);

      toast.error("Gagal update role");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REMOVE ADMIN
  // =========================
  const removeAdmin = async (id) => {
    try {
      setLoading(true);

      await API.patch(`/users/${id}/remove-admin`);

      toast.success("Admin berhasil dibatalkan");

      fetchUsers();

      closeConfirm();
    } catch (err) {
      console.log("REMOVE ADMIN ERROR:", err);

      toast.error("Gagal membatalkan admin");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // OPEN MODAL
  // =========================
  const handleEdit = (user) => {
    setSelectedUser(user);

    setForm({
      name: user.name || "",
      npm: user.npm || "",
      university: user.university || "",
    });
  };

  // =========================
  // CLOSE MODAL
  // =========================
  const closeModal = () => {
    setSelectedUser(null);

    setForm({
      name: "",
      npm: "",
      university: "",
    });
  };

  // =========================
  // INPUT CHANGE
  // =========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // UPDATE USER
  // =========================
  const handleUpdate = async (e) => {
    if (e) e.preventDefault();

    // VALIDASI
    if (!form.name || !form.npm || !form.university) {
      toast.error("Semua field wajib diisi");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: form.name,
        npm: form.npm,
        university: form.university,
      };

      await API.patch(`/users/${selectedUser.id}`, payload);

      toast.success("User berhasil diupdate");

      await fetchUsers();

      closeModal();
    } catch (err) {
      console.log("UPDATE ERROR:", err?.response?.data || err);

      toast.error(err?.response?.data?.message || "Gagal update user");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FILTER
  // =========================
  const filteredData = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPage = Math.ceil(filteredData.length / perPage);

  useEffect(() => {
    setPage(1);
  }, [search, users]);

  const paginatedData = filteredData.slice(
    (page - 1) * perPage,
    page * perPage,
  );

  const nextPage = () => {
    if (page < totalPage) {
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  // =========================
  // ROLE STYLE
  // =========================
  const getRoleStyle = (role) => {
    if (role === "SUPER_ADMIN") {
      return "bg-violet-50 text-violet-600 border border-violet-100";
    }

    if (role === "ADMIN") {
      return "bg-blue-50 text-blue-600 border border-blue-100";
    }

    return "bg-gray-50 text-gray-600 border border-gray-100";
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">User Management</h1>

        <p className="text-sm text-gray-400">Manage all registered users</p>
      </div>

      {/* CARD */}
      <div className="bg-white shadow rounded-xl p-4">
        {/* SEARCH */}
        <div className="flex justify-end mb-4">
          <input
            type="text"
            placeholder="Cari nama..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-gray-500 border-b">
              <tr>
                <th className="py-3">Name</th>
                <th>Email</th>
                <th>NPM</th>
                <th>University</th>
                <th>Role</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-400">
                    No users found
                  </td>
                </tr>
              ) : (
                paginatedData.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold">
                        {user?.name?.charAt(0)?.toUpperCase()}
                      </div>

                      {user.name}
                    </td>

                    <td className="text-gray-500">{user.email}</td>

                    <td className="text-gray-500">{user.npm || "-"}</td>

                    <td className="text-gray-500">{user.university || "-"}</td>

                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleStyle(
                          user.role,
                        )}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="text-center space-x-2">
                      {user.role === "STUDENT" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleEdit(user)}
                            className="px-2 py-1 text-xs bg-yellow-50 text-yellow-600 border border-yellow-100 rounded hover:bg-yellow-100"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => openConfirm("make-admin", user)}
                            className="px-2 py-1 text-xs bg-blue-50 text-blue-600 border border-blue-100 rounded hover:bg-blue-100 inline-flex items-center gap-1"
                          >
                            <ShieldCheck size={12} />
                            Admin
                          </button>

                          <button
                            type="button"
                            onClick={() => openConfirm("delete", user)}
                            className="px-2 py-1 text-xs bg-red-50 text-red-600 border border-red-100 rounded hover:bg-red-100 inline-flex items-center gap-1"
                          >
                            <Trash2 size={12} />
                            Delete
                          </button>
                        </>
                      )}

                      {user.role === "ADMIN" && (
                        <button
                          type="button"
                          onClick={() => openConfirm("remove-admin", user)}
                          className="px-2 py-1 text-xs bg-orange-50 text-orange-600 border border-orange-100 rounded hover:bg-orange-100 inline-flex items-center gap-1"
                        >
                          <ShieldX size={12} />
                          Remove Admin
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {totalPage > 1 && (
          <div className="flex justify-end items-center mt-4 gap-2">
            <button
              type="button"
              onClick={prevPage}
              disabled={page === 1}
              className="px-3 py-1 rounded bg-gray-100 disabled:opacity-50 text-sm"
            >
              Prev
            </button>

            <span className="text-sm text-gray-500">
              {page} / {totalPage}
            </span>

            <button
              type="button"
              onClick={nextPage}
              disabled={page === totalPage}
              className="px-3 py-1 rounded bg-blue-500 text-white disabled:opacity-50 text-sm"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-semibold text-gray-800">Edit User</h2>

              <button
                type="button"
                onClick={closeModal}
                className="text-gray-400 hover:text-red-500 transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full px-4 py-3 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />

              <input
                name="npm"
                value={form.npm}
                onChange={handleChange}
                placeholder="NPM"
                className="w-full px-4 py-3 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />

              <input
                name="university"
                value={form.university}
                onChange={handleChange}
                placeholder="University"
                className="w-full px-4 py-3 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleUpdate}
                disabled={loading}
                className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm transition disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM MODAL */}
      {confirmModal.open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">
              {confirmModal.type === "delete" && "Hapus User"}

              {confirmModal.type === "make-admin" && "Jadikan Admin"}

              {confirmModal.type === "remove-admin" && "Batalkan Admin"}
            </h2>

            <p className="text-sm text-gray-500 leading-relaxed">
              {confirmModal.type === "delete" &&
                `Yakin ingin menghapus ${confirmModal.user?.name}?`}

              {confirmModal.type === "make-admin" &&
                `Yakin ingin menjadikan ${confirmModal.user?.name} sebagai ADMIN?`}

              {confirmModal.type === "remove-admin" &&
                `Yakin ingin membatalkan role ADMIN dari ${confirmModal.user?.name}?`}
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={closeConfirm}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  if (confirmModal.type === "delete") {
                    deleteUser(confirmModal.user.id);
                  }

                  if (confirmModal.type === "make-admin") {
                    makeAdmin(confirmModal.user.id);
                  }

                  if (confirmModal.type === "remove-admin") {
                    removeAdmin(confirmModal.user.id);
                  }
                }}
                className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm disabled:opacity-50"
              >
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;
