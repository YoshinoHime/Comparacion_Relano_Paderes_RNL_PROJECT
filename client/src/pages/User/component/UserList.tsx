import { useEffect, useState, type FC } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../../components/Table/index";
import UserService from "../../../service/UserService";
import Spinner from "../../../components/Spinner/Spinner";
import type { UserColumns } from "../../../Interface/UserInterface";

interface UserListProps {
  onAddUser: () => void;
  onEditUser: (user: UserColumns) => void;
  onDeleteUser: (user: UserColumns) => void;
  refreshKey: boolean;
}

const UserList: FC<UserListProps> = ({ onAddUser, onEditUser, onDeleteUser, refreshKey }) => {
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [users, setUsers] = useState<UserColumns[]>([]);

  useEffect(() => {
    const load = async () => {
      setLoadingUsers(true);
      try {
        const res = await UserService.loadUsers();
        setUsers(res.data.users);
      } catch {
        setUsers([]);
      } finally {
        setLoadingUsers(false);
      }
    };
    load();
  }, [refreshKey]);

  const formatName = (user: UserColumns) => {
    let name = `${user.last_name}, ${user.first_name}`;
    if (user.middle_name) name += ` ${user.middle_name.charAt(0)}.`;
    if (user.suffix_name) name += ` ${user.suffix_name}`;
    return name;
  };

  if (loadingUsers) {
    return (
      <div className="flex justify-center py-8">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-coffee-dark">Users</h2>
        <button type="button" onClick={onAddUser} className="btn-primary">
          Add User
        </button>
      </div>
      <div className="overflow-x-auto rounded-lg border border-coffee-cream">
        <Table className="w-full text-sm">
          <TableHeader>
            <TableRow className="table-header">
              <TableCell isHeader className="px-4 py-3 text-left">Name</TableCell>
              <TableCell isHeader className="px-4 py-3 text-left">Position</TableCell>
              <TableCell isHeader className="px-4 py-3 text-left">Username</TableCell>
              <TableCell isHeader className="px-4 py-3 text-center">Actions</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell className="px-4 py-6 text-center text-coffee-muted">
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.user_id} className="border-b border-coffee-cream hover:bg-coffee-cream/30">
                  <TableCell className="px-4 py-3">{formatName(user)}</TableCell>
                  <TableCell className="px-4 py-3 text-coffee-muted">
                    {user.position?.position_name ?? "—"}
                  </TableCell>
                  <TableCell className="px-4 py-3">{user.username}</TableCell>
                  <TableCell className="px-4 py-3 text-center">
                    <button
                      type="button"
                      className="text-coffee-primary hover:underline mr-3"
                      onClick={() => onEditUser(user)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="text-coffee-danger hover:underline"
                      onClick={() => onDeleteUser(user)}
                    >
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default UserList;
