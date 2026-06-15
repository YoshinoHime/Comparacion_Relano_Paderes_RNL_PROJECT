import { useState, type FC, type FormEvent, type ChangeEvent } from "react";
import { useAuth } from "../../context/AuthContext";
import AuthService from "../../service/AuthService";
import FloatingLabelInput from "../../components/input/FloatingLabelInput";
import SubmitButton from "../../components/Button/SubmitButton";
import ToastMessage from "../../components/Toast Message/ToastMessage";
import { useToastMessage } from "../../Hooks/UseToastMessage";

const ProfilePage: FC = () => {
  const { user, setUser } = useAuth();
  const { message, isFailed, isVisible, showToastMessage, closeToastMessage } =
    useToastMessage("", false, false);

  const [firstName, setFirstName] = useState(user?.first_name ?? "");
  const [middleName, setMiddleName] = useState(user?.middle_name ?? "");
  const [lastName, setLastName] = useState(user?.last_name ?? "");
  const [suffixName, setSuffixName] = useState(user?.suffix_name ?? "");
  const [birthDate, setBirthDate] = useState(user?.birth_date ?? "");
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const [uploadingPicture, setUploadingPicture] = useState(false);

  const profilePic = user?.profile_picture
    ? `${import.meta.env.VITE_API_URL?.replace("/api", "")}/storage/${user.profile_picture}`
    : null;

  const handleUpdateProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await AuthService.updateProfile({
        first_name: firstName,
        middle_name: middleName,
        last_name: lastName,
        suffix_name: suffixName,
        birth_date: birthDate,
      });
      setUser(res.data.user);
      showToastMessage(res.data.message);
    } catch {
      showToastMessage("Failed to update profile.", true);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      const res = await AuthService.changePassword({
        current_password: currentPassword,
        password,
        password_confirmation: passwordConfirmation,
      });
      setCurrentPassword("");
      setPassword("");
      setPasswordConfirmation("");
      showToastMessage(res.data.message);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      showToastMessage(err.response?.data?.message ?? "Failed to change password.", true);
    } finally {
      setSavingPassword(false);
    }
  };

  const handlePictureChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPicture(true);
    try {
      const formData = new FormData();
      formData.append("profile_picture", file);
      const res = await AuthService.updateProfilePicture(formData);
      setUser(res.data.user);
      showToastMessage(res.data.message);
    } catch {
      showToastMessage("Failed to update profile picture.", true);
    } finally {
      setUploadingPicture(false);
    }
  };

  return (
    <>
      <ToastMessage
        message={message}
        isFailed={isFailed}
        isVisible={isVisible}
        onClose={closeToastMessage}
      />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-coffee-dark">Profile</h1>
        <p className="text-coffee-muted text-sm mt-1">Manage your account settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-coffee-dark mb-4">Profile Picture</h2>
          <div className="flex items-center gap-4">
            {profilePic ? (
              <img src={profilePic} alt="Profile" className="w-20 h-20 rounded-full object-cover border-2 border-coffee-latte" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-coffee-primary flex items-center justify-center text-white text-2xl font-bold">
                {user?.first_name?.charAt(0) ?? "U"}
              </div>
            )}
            <div>
              <label className="btn-primary cursor-pointer inline-block">
                {uploadingPicture ? "Uploading..." : "Change Picture"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePictureChange}
                  disabled={uploadingPicture}
                />
              </label>
              <p className="text-xs text-coffee-muted mt-1">Max 2MB, JPG/PNG</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-coffee-dark mb-4">Account Info</h2>
          <p className="text-sm text-coffee-muted mb-1">Username: <strong>{user?.username}</strong></p>
          {user?.position && (
            <p className="text-sm text-coffee-muted">Position: <strong>{user.position.position_name}</strong></p>
          )}
        </div>

        <div className="card lg:col-span-2">
          <h2 className="text-lg font-semibold text-coffee-dark mb-4">Edit Profile</h2>
          <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FloatingLabelInput label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            <FloatingLabelInput label="Middle Name" value={middleName} onChange={(e) => setMiddleName(e.target.value)} />
            <FloatingLabelInput label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
            <FloatingLabelInput label="Suffix Name" value={suffixName} onChange={(e) => setSuffixName(e.target.value)} />
            <FloatingLabelInput label="Birth Date" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
            <div className="md:col-span-2 flex justify-end">
              <SubmitButton loading={savingProfile} title="Save Profile" loadingLabel="Saving..." />
            </div>
          </form>
        </div>

        <div className="card lg:col-span-2">
          <h2 className="text-lg font-semibold text-coffee-dark mb-4">Change Password</h2>
          <form onSubmit={handleChangePassword} className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl">
            <FloatingLabelInput label="Current Password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
            <FloatingLabelInput label="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <FloatingLabelInput label="Confirm Password" type="password" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} required />
            <div className="md:col-span-3 flex justify-end">
              <SubmitButton loading={savingPassword} title="Change Password" loadingLabel="Changing..." />
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;
