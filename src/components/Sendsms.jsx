
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';

export default function Sendsms() {
  const messageValue = useSelector(state => state.formSlice.messageText);
  const contactName = useSelector(state => state.formSlice.userName);
  const contactMobile = useSelector(state => state.formSlice.userMobile);
  const contactEmail = useSelector(state => state.formSlice.userEmail);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      uname: contactName || '',
      umobile: contactMobile || '',
      uemail: contactEmail || '',
      umessage: messageValue || '',
    },
    validationSchema: Yup.object({
      uname: Yup.string()
        .min(2, 'Must be 2 characters or more')
        .max(25, 'Must be 25 characters or less')
        .required('Name Required'),
      umobile: Yup.string()
        .required('Mobile Number Required')
        .matches(/^[0-9]{10}$/, 'Invalid mobile number'),
      uemail: Yup.string()
        .email('Invalid email address')
        .required('Email Required'),
      umessage: Yup.string()
        .min(2, 'Message must be at least 2 characters')
        .max(150, 'Message must be 150 characters or less')
        .required('Message Required'),
    }),
    onSubmit: (values, { setStatus }) => {
      // Validation is handled here. Connect your SMS/email provider to send this payload.
      console.log('Validated SMS/Email details:', values);
      setStatus('Details validated. Connect an SMS/email service to send this message.');
    },
  });

  const fieldClass = "w-full px-3 py-2.5 bg-[#F5F9F7] border border-[#DDEAE5] rounded-xl text-[#263B39] text-sm outline-none transition-all duration-200 placeholder:text-[#9AA9A3] focus:bg-white focus:border-[#159A83] focus:ring-4 focus:ring-[#159A83]/10";

  return (
    <section className="bg-white rounded-2xl border border-[#E2ECE7] shadow-sm p-4 sm:p-5">

      {/* Heading */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-[10px] font-bold tracking-[2px] text-[#159A83] mb-1">
            MESSAGE COMPOSER
          </p>

          <h1 className="text-xl font-bold text-[#263B39]">
            Send a message
          </h1>

          <p className="text-xs text-[#82918C] mt-1">
            Choose a contact and prepare your SMS or email.
          </p>
        </div>

        <span
          className="w-9 h-9 shrink-0 flex items-center justify-center rounded-xl bg-[#E5F5EF] text-[#159A83] text-xl font-bold"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>

      {/* Form */}
      <form
        className="flex flex-col gap-3"
        onSubmit={formik.handleSubmit}
        noValidate
      >

        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="uname" className="text-xs font-semibold text-[#344C45]">
            Full name
          </label>

          <input
            id="uname"
            name="uname"
            type="text"
            placeholder="Enter recipient name"
            className={`${fieldClass} ${
              formik.touched.uname && formik.errors.uname
                ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                : ''
            }`}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.uname}
          />

          {formik.touched.uname && formik.errors.uname && (
            <p className="text-xs font-medium text-red-500">
              {formik.errors.uname}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="umobile" className="text-xs font-semibold text-[#344C45]">
            Mobile number
          </label>

          <input
            id="umobile"
            name="umobile"
            type="tel"
            placeholder="10-digit mobile number"
            className={`${fieldClass} ${
              formik.touched.umobile && formik.errors.umobile
                ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                : ''
            }`}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.umobile}
          />

          {formik.touched.umobile && formik.errors.umobile && (
            <p className="text-xs font-medium text-red-500">
              {formik.errors.umobile}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="uemail" className="text-xs font-semibold text-[#344C45]">
            Email address
          </label>

          <input
            id="uemail"
            name="uemail"
            type="email"
            placeholder="name@example.com"
            className={`${fieldClass} ${
              formik.touched.uemail && formik.errors.uemail
                ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                : ''
            }`}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.uemail}
          />

          {formik.touched.uemail && formik.errors.uemail && (
            <p className="text-xs font-medium text-red-500">
              {formik.errors.uemail}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="umessage" className="text-xs font-semibold text-[#344C45]">
            Your message
          </label>

          <textarea
            id="umessage"
            name="umessage"
            placeholder="Write your message here..."
            rows={3}
            className={`${fieldClass} resize-y min-h-[85px] ${
              formik.touched.umessage && formik.errors.umessage
                ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                : ''
            }`}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.umessage}
          />

          <div className="flex items-center justify-between gap-2">
            {formik.touched.umessage && formik.errors.umessage ? (
              <p className="text-xs font-medium text-red-500">
                {formik.errors.umessage}
              </p>
            ) : (
              <span className="text-[11px] text-[#94A39D]">
                Keep your message under 150 characters.
              </span>
            )}

            <span className="text-xs font-semibold text-[#159A83] whitespace-nowrap">
              {formik.values.umessage.length}/150
            </span>
          </div>
        </div>

        {/* Status */}
        {formik.status && (
          <p
            className="text-xs text-[#27675B] bg-[#E5F5EF] border border-[#C8E9DC] rounded-xl p-2.5"
            role="status"
          >
            {formik.status}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-3 bg-[#159A83] hover:bg-[#117C6B] text-white text-sm font-semibold py-3 px-4 rounded-xl shadow-md shadow-emerald-900/10 transition-all duration-300 hover:shadow-lg active:scale-[0.98] disabled:opacity-60"
          disabled={formik.isSubmitting}
        >
          Validate message
          <span aria-hidden="true" className="text-lg">→</span>
        </button>

      </form>

      <p className="text-[11px] text-center text-[#94A39D] mt-3">
        Your selected contact and message are prefilled from the dashboard.
      </p>

    </section>
  );
}
