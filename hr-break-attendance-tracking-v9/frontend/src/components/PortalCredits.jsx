export default function PortalCredits({ className = '', employeePortal = false }) {
  if (employeePortal) {
    return (
      <p className={['portal-credits', className].filter(Boolean).join(' ')}>
        <span>©2026 HTSK - PortCity BPO All rights reserved</span>
        <span>WorkPulse - Employee Break & Attendance Tracker</span>
        <span>Version 9.0 - GTA VI Special Edition</span>
      </p>
    );
  }

  return (
    <p className={['portal-credits', className].filter(Boolean).join(' ')}>
      <span>HTSK - PortCity BPO ©2026</span>
      {/*<span>©2026 All Rights Reserved</span>}*/}
      <span>WorkPulse - Version 9.0</span>
      <span>GTA VI Special Edition</span>
    </p>
  );
}
