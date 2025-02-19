import React from 'react'
import { cancelStyles } from '../Cancellation/cancelStyles';
import { CircleCheck } from 'lucide-react';

const CheckListItem = ({ children }) => {
  return (
    <div className={cancelStyles.icon}>
      <CircleCheck className={cancelStyles.icon1} />
      <span>{children}</span>
    </div>
  );
};

const Cancel = () => {
  return (
    <div className={cancelStyles.main}>
      <div className={cancelStyles.main1}>
        <h1 className={cancelStyles.cancel}>Cancellation, Return, and Refund Policy</h1>
        <p className={cancelStyles.desc}>
          At Look Out Line, we prioritize your satisfaction. Please take a moment to read our policy to ensure a smooth
          experience with your purchase.
        </p>

        {/* Order Cancellation Policy */}
        <div className={cancelStyles.cancelmain}>
          <h2 className={cancelStyles.orderpolicy}>1. Order Cancellation Policy</h2>
          <p>For a hassle-free experience, here's everything you need to know about cancellations:</p>
          <h3 className={cancelStyles.cctvproducts}>For CCTV Products:</h3>
          <CheckListItem>Before Shipment: Cancel within 7 hours for a full refund.</CheckListItem>
          <CheckListItem>After Shipment: Cancellations are not possible, but returns can be requested.</CheckListItem>
          <h3 className={cancelStyles.installation}>For Installation Services:</h3>
          <CheckListItem>Before Appointment: Cancel up to 2 hours before the installation for a full refund.</CheckListItem>
          <CheckListItem>After Technician Dispatch: Service charges may apply.</CheckListItem>
          <CheckListItem>Missed Appointments: A reappointment fee may be applied.</CheckListItem>
        </div>

        {/* Return Policy */}
        <div className={cancelStyles.cancelmain2}>
          <h2 className={cancelStyles.returnpolicy}>2. Return Policy</h2>
          <p>We want your purchases to meet your expectations. Here's our return policy:</p>
          <h3 className={cancelStyles.cctv2}>For CCTV Products:</h3>
          <CheckListItem>Return within 7 days of delivery for a full refund.</CheckListItem>
          <CheckListItem>Products must be unused, with original packaging and accessories.</CheckListItem>
          <h3 className={cancelStyles.installation2}>For Installation Services:</h3>
          <p>No refunds after service completion, but we offer free correction if issues arise due to improper installation.</p>
        </div>

        {/* Refund Policy */}
        <div className={cancelStyles.cancelmain3}>
          <h2 className={cancelStyles.refund}>3. Refund Policy</h2>
          <CheckListItem>Refunds will be initiated within [X] business days after approval.</CheckListItem>
          <CheckListItem>The amount will be credited to your original payment method.</CheckListItem>
        </div>
      </div>
    </div>
  )
}

export default Cancel;
