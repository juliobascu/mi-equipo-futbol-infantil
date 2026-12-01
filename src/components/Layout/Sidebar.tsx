import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTeam } from '../../contexts/TeamContext';
import {
  Users,
  Calendar,
  Trophy,
  MessageSquare,
  LogOut,
  User,
  ChevronDown,
} from 'lucide-react';
import styles from './Sidebar.module.css';

const navItems = [
  { to: '/plantilla', label: 'Plantilla', icon: Users, roles: ['admin', 'coach', 'parent', 'player'] },
  { to: '/calendario', label: 'Calendario', icon: Calendar, roles: ['admin', 'coach', 'parent', 'player'] },
  { to: '/estadisticas', label: 'Estadísticas', icon: Trophy, roles: ['admin', 'coach', 'parent', 'player'] },
  { to: '/comunicacion', label: 'Comunicación', icon: MessageSquare, roles: ['admin', 'coach', 'parent', 'player'] },
];

export function Sidebar() {
  const { profile, signOut, isCoach, isAdmin } = useAuth();
  const { currentTeam } = useTeam();
  const navigate = useNavigate();

  const filteredNav = navItems.filter((item) => {
    if (item.roles.includes('player') && item.roles.includes('parent')) return true;
    if (isAdmin || isCoach) return true;
    return item.roles.includes(profile?.role ?? '');
  });

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.logo}>⚽</span>
        <span className={styles.appName}>Mi Equipo</span>
        {currentTeam && (
          <div className={styles.teamBadge}>
            <span>{currentTeam.name}</span>
            <span className={styles.category}>{currentTeam.category}</span>
          </div>
        )}
      </div>

      <nav className={styles.nav}>
        {filteredNav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.linkActive}` : styles.link)}
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.user}>
          <div className={styles.avatar}>
            {profile?.photoURL ? (
              <img src={profile.photoURL} alt="" />
            ) : (
              <User size={20} />
            )}
          </div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{profile?.displayName || profile?.email}</span>
            <span className={styles.userRole}>{profile?.role}</span>
          </div>
          <ChevronDown size={16} className={styles.chevron} />
        </div>
        <button type="button" className={styles.logout} onClick={handleSignOut} aria-label="Cerrar sesión">
          <LogOut size={18} />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}
