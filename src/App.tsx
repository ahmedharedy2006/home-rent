import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HouseList from './HouseList';
import { HouseDetail } from './HouseDetail';
import AddHouse from './AddHouse';
import EditHouse from './EditHouse';
import Login from './login';
import Register from './RegisterForm';
import UsersTable from './Users';
import AssignClaims from './AssignClaims';
import EmployeeReport from './report';
import './assets/app.min.css';
import './assets/vendor.min.css';
import logo from './assets/logo.png';
import "remixicon/fonts/remixicon.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/site.css";
import UserProfileDropdown from './user';
import sidebarBg from "./assets/side-bg.png";
import FreeLocationMap from './map';


// Simple CSS-based collapse solution
const BootstrapCollapse: React.FC<{ id: string, isOpen: boolean, children: React.ReactNode }> = ({ id, isOpen, children }) => {
  return (
    <div
      id={id}
      className={isOpen ? 'collapse show' : 'collapse'}
      style={isOpen ? { display: 'block' } : { display: 'none' }}
    >
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    group1: false,
    group2: false,
    group3: false,
    group4: false,
    group5: false
  });

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleGroup = (groupName: string) => {
    setOpenGroups(prev => ({
      ...prev,
      [groupName]: !prev[groupName]
    }));
  };

  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav
        dir="rtl"
        className="navbar fixed-top navbar-expand-lg pt-0 pt-md-0 pt-lg-3"
        style={{
          marginBottom: '20px',
          zIndex: 300,
          backgroundColor: 'whitesmoke',
          height: '60px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          right: '0'
        }}
      >
        <div className="container-fluid d-flex justify-content-lg-between justify-content-md-between justify-content-around flex-nowrap">
          <div className="d-flex align-items-center">
            {/* Sidebar Toggle */}
            <button className="nav-link active px-2" style={{ color: 'black' }} onClick={toggleSidebar}>
              <i className="ri-menu-5-line fs-24"></i>
            </button>
            <a className="navbar-brand me-0" href="#">
              <img src={logo} width="70px" alt="Logo" />
            </a>
            <h4
              className="d-none d-lg-block d-md-block text-nowrap"
              style={{ color: '#992121', marginBottom: 0 , fontSize: '18px'}}
            >
              القيادة العامة لشرطة الفجيرة
            </h4>
          </div>
          <div className="d-sm-block">
            <UserProfileDropdown />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div style={{ paddingTop: '80px', display: 'flex', minHeight: '100vh' }}>
        {/* Sidebar */}
        <div
          className={`sidenav-menu ${sidebarOpen ? '' : 'collapsed'}`}
          style={{
            zIndex: 200,
            backgroundImage: `url(${sidebarBg})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            width: sidebarOpen ? '250px' : '60px', // shrinks instead of disappearing
            transition: 'width 0.3s ease',
            flexShrink: 0,
            overflow: 'hidden'
          }}
        >
          <div style={{ height: '100vh', overflowY: 'auto' }}>
            <ul className="side-nav gap-0">
              <br />
              <br />
              {/* Sidebar Items */}
              <li className="side-nav-item border border-top border-bottom">
                <a href="/" className="side-nav-link padding d-flex align-items-center" id="home">
                  <span className="menu-icon">
                    <i className="ri-home-4-line text-primary"></i>
                  </span>
                  {sidebarOpen && <span className="menu-text ms-2"> الرئيسية </span>}
                </a>
              </li>

              <li className="side-nav-item border border-top border-bottom">
                <a
                  href="#group1"
                  role="button"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleGroup('group1');
                  }}
                  className="side-nav-link d-flex align-items-center"
                >
                  <span className="menu-icon">
                    <i className="ri-group-line text-primary"></i>
                  </span>
                  {sidebarOpen && <span className="menu-text ms-2"> وحدة بيانات المستخدمين </span>}
                  {sidebarOpen && <span className="menu-arrow"></span>}
                </a>

                {sidebarOpen && (
                  <BootstrapCollapse id="group1" isOpen={openGroups.group1}>
                    <ul className="sub-menu bg-white border border-top-0 border-bottom-0 border-start-0 border-4 border-danger-subtle">
                      <li className="side-nav-item">
                        <a href="/centers" className="side-nav-link d-flex align-items-center">
                          <span className="menu-icon">
                            <i className="ri-building-line text-primary"></i>
                          </span>
                          <span className="menu-text ms-2"> قائمة بيانات المراكز </span>
                        </a>
                      </li>
                      <li className="side-nav-item">
                        <a href="/services" className="side-nav-link d-flex align-items-center">
                          <span className="menu-icon">
                            <i className="ri-list-check-2 text-primary"></i>
                          </span>
                          <span className="menu-text ms-2"> قائمة الخدمات </span>
                        </a>
                      </li>
                    </ul>
                  </BootstrapCollapse>
                )}
              </li>

              {/* More items ... */}
            </ul>
          </div>
        </div>

        {/* Page Content */}
        <div
          className="content"
          style={{
            flexGrow: 1,
            padding: '20px',
            transition: 'margin-right 0.3s ease',
            marginRight: sidebarOpen ? '250px' : '0' // shifts with sidebar
          }}
        >
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/users" element={<UsersTable />} />
            <Route path="/user/:id/claims" element={<AssignClaims />} />
            <Route path="/register" element={<Register />} />
            <Route path="/houses" element={<HouseList />} />
            <Route path="/house/:id" element={<HouseDetail />} />
            <Route path="/house/add" element={<AddHouse />} />
            <Route path="/house/edit/:id" element={<EditHouse />} />
            <Route path="/report" element={<EmployeeReport />} />
            <Route path="/map" element={<FreeLocationMap />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
