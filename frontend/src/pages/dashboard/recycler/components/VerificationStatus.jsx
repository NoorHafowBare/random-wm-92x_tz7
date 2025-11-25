/**
 * ==========================================
 * RECYCLER DASHBOARD - VERIFICATION STATUS
 * ==========================================
 * Component to display recycler verification status
 * ==========================================
 */

import { CheckCircle, XCircle, Clock } from "lucide-react";

const VerificationStatus = ({ status, notes }) => {
  const statusConfig = {
    pending: { 
      icon: <Clock className="h-5 w-5 text-primary" />, 
      text: 'Pending Verification', 
      color: 'text-primary',
      bg: 'bg-secondary border-border'
    },
    approved: { 
      icon: <CheckCircle className="h-5 w-5 text-primary" />, 
      text: 'Verified', 
      color: 'text-primary',
      bg: 'bg-secondary border-border'
    },
    rejected: { 
      icon: <XCircle className="h-5 w-5 text-destructive" />, 
      text: 'Rejected', 
      color: 'text-destructive',
      bg: 'bg-secondary border-destructive'
    },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <div className={`border-2 rounded-lg p-6 ${config.bg}`}>
      <div className="flex items-center gap-4">
        {config.icon}
        <div>
          <h3 className="font-semibold text-lg">Verification Status</h3>
          <p className={config.color}>{config.text}</p>
          {status === 'pending' && (
            <p className="text-sm text-muted-foreground mt-2">
              Please complete your profile to get verified by admin.
            </p>
          )}
          {status === 'rejected' && notes && (
            <p className="text-sm text-muted-foreground mt-2">
              Reason: {notes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerificationStatus;

