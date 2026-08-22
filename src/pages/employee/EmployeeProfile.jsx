import React from 'react';
import { User, Mail, Phone, MapPin, Calendar, Briefcase, Award } from 'lucide-react';

const EmployeeProfile = () => {
  return (
    <div className="emp-placeholder-page">
      <div className="emp-placeholder-icon">
        <User size={48} />
      </div>
      <h1 className="emp-placeholder-title">My Profile</h1>
      <p className="emp-placeholder-desc">
        Manage your personal information, contact details, and work history here.
        <br />
        This section is coming soon.
      </p>
      <div className="emp-placeholder-features">
        <div className="emp-placeholder-feature">
          <Mail size={16} /> Contact Info
        </div>
        <div className="emp-placeholder-feature">
          <Phone size={16} /> Emergency Contacts
        </div>
        <div className="emp-placeholder-feature">
          <MapPin size={16} /> Address Details
        </div>
        <div className="emp-placeholder-feature">
          <Calendar size={16} /> Work History
        </div>
        <div className="emp-placeholder-feature">
          <Briefcase size={16} /> Documents
        </div>
        <div className="emp-placeholder-feature">
          <Award size={16} /> Certifications
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
