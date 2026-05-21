import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: "Cloud Energy Photoelectric Limited & Cloud Ride App Privacy Policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-[#0a1628] py-20 px-4 sm:px-6 lg:px-8 text-center text-white border-b-4 border-[#faa831]">
        <div className="max-w-3xl mx-auto animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-clash font-bold mb-4">PRIVACY POLICY</h1>
          <p className="text-xl text-gray-300">Cloud Energy Photoelectric Limited & Cloud Ride App</p>
          <p className="text-sm text-[#faa831] mt-4 font-medium uppercase tracking-widest">Updated May 2026</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
          
          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-8 mb-4">1. Introduction and Scope</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Cloud Energy Photoelectric Limited is a renewable energy and technology company incorporated and operating in Nigeria. We provide solar energy solutions, electric mobility services, and related technology products, including our ride-hailing services known as Cloud Ride (the "App").
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            This Privacy Policy explains how we collect, use, store, share, and protect your personal information when you:
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-2">
            <li>Visit our website at www.cloudenergy.com.ng or www.cloudride.com.ng</li>
            <li>Download and use the Cloud Ride mobile application</li>
            <li>Contact us for customer support or business inquiries</li>
            <li>Subscribe to our newsletters, promotions, or communications</li>
            <li>Enter into any contract or business relationship with us</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            This Policy applies to all users of our platforms, including individual customers, corporate clients, drivers, partners, and visitors, whether located in Nigeria or elsewhere. This Privacy Policy is designed to comply with the Nigeria Data Protection Act (NDPA) 2023, the Nigeria Data Protection Regulation (NDPR) 2019, and reflects the principles of the EU General Data Protection Regulation (GDPR) where applicable to international users.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed font-medium">
            By accessing our website or using the Cloud Ride App, you acknowledge that you have read, understood, and agreed to the terms of this Privacy Policy. If you do not agree, please discontinue use of our platforms immediately.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">2. Information We Collect</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We collect different categories of information depending on how you interact with our platforms. Below is a clear breakdown of what we collect and why.
          </p>
          
          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">2.1 Personal Identification Data</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Date of birth (where applicable for age verification)</li>
            <li>Government-issued identification (e.g., NIN, driver's license, passport) for driver verification</li>
            <li>Profile photograph</li>
            <li>Billing and payment information (processed through secure third-party payment gateways)</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">2.2 Ride and Mobility Data</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Pick-up and drop-off locations</li>
            <li>Real-time GPS location during active trips</li>
            <li>Trip history, routes, and duration</li>
            <li>Fare information and transaction records</li>
            <li>Driver and vehicle information (for drivers registered on the platform)</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">2.3 Device and Technical Data</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>IP address and device identifier</li>
            <li>Browser type, version, and operating system</li>
            <li>Mobile device type and unique device ID</li>
            <li>App version and usage logs</li>
            <li>Crash reports and performance diagnostics</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">2.4 Usage and Behavioral Data</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Pages visited and features used</li>
            <li>Search queries within the App</li>
            <li>Clickstream data and session duration</li>
            <li>Preferences and settings configured in your account</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">2.5 Communications Data</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Customer support messages, emails, and chat logs</li>
            <li>Feedback, ratings, and reviews submitted through the App</li>
            <li>Survey responses and user research participation</li>
          </ul>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">3. How We Collect Your Information</h2>
          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">3.1 Directly from You</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Account registration and profile setup on the Cloud Ride App or website</li>
            <li>Booking a ride or requesting services</li>
            <li>Completing forms, surveys, or feedback requests</li>
            <li>Contacting our support team via email, phone, or in-app messaging</li>
            <li>Applying to become a Cloud Ride driver or partner</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">3.2 Automatically via Technology</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>When you visit our website, cookies and web analytics tools collect behavioral and device data automatically</li>
            <li>The Cloud Ride App collects GPS and location data when the app is active and you have granted location permissions</li>
            <li>Server logs automatically record IP addresses, timestamps, and device metadata</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">3.3 From Third Parties and Partners</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Payment processors (e.g., Paystack, Flutterwave) may share transaction verification data</li>
            <li>Identity verification service providers may share verification outcomes</li>
            <li>Mapping and navigation service providers (e.g., Google Maps) may share location-related data</li>
            <li>Marketing and analytics partners may provide aggregated audience insights</li>
            <li>Social media platforms, if you log in via OAuth integrations (e.g., Google, Facebook)</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We only receive data from third parties that are bound by equivalent data protection obligations. We do not purchase personal data from data brokers.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">4. Purpose of Data Collection and Use</h2>
          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">4.1 Service Delivery</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Processing ride bookings and matching riders with available drivers</li>
            <li>Calculating fares and processing payments</li>
            <li>Enabling real-time navigation and route optimization</li>
            <li>Managing driver onboarding and vehicle verification</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">4.2 Account Management</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Creating and maintaining your user account</li>
            <li>Authenticating your identity and preventing unauthorized access</li>
            <li>Processing account updates, password resets, and preferences</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">4.3 Safety and Security</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Monitoring for fraudulent, abusive, or illegal activity on the platform</li>
            <li>Verifying driver identities and vehicle credentials</li>
            <li>Responding to emergency situations or safety incidents during trips</li>
            <li>Enforcing our Terms of Service and community guidelines</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">4.4 Customer Support</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Responding to enquiries, complaints, and support requests</li>
            <li>Resolving disputes between riders and drivers</li>
            <li>Improving service quality based on feedback</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">4.5 Communications and Marketing</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Sending transactional notifications (booking confirmations, receipts, status updates)</li>
            <li>Sending promotional offers, discounts, and news about Cloud Energy and Cloud Ride (only with your consent)</li>
            <li>Personalising communications based on your usage history and preferences</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">4.6 Analytics and Product Improvement</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Analysing platform performance and user behaviour to improve our services</li>
            <li>Conducting research and internal reporting</li>
            <li>Developing new features and testing product improvements</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">4.7 Legal and Regulatory Compliance</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Complying with obligations under Nigerian law, including tax, anti-money laundering, and transport regulations</li>
            <li>Responding to valid legal requests from authorities</li>
            <li>Maintaining records as required by law</li>
          </ul>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">5. Legal Basis for Processing Personal Data</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We do not process your personal data arbitrarily. Every processing activity is grounded in at least one lawful basis under the NDPA 2023 and, where applicable, the GDPR. Our legal bases are:
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">5.1 Contractual Necessity</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>You book a ride and we process your location and payment data to fulfil the trip</li>
            <li>You register as a driver and we process your identification to onboard you</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">5.2 Consent</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Marketing communications (SMS, email, push notifications)</li>
            <li>Collection of location data in the background</li>
            <li>Cookies and tracking technologies beyond strictly necessary ones</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            You have the right to withdraw consent at any time without affecting the lawfulness of prior processing. See Section 10 (Your Rights) for details.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">5.3 Legitimate Interests</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Fraud prevention and platform security</li>
            <li>Network and information security</li>
            <li>Improving and optimising our services through analytics</li>
            <li>Business development and strategic planning</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">5.4 Legal Obligation</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Tax records and financial reporting obligations</li>
            <li>Compliance with regulatory investigations or court orders</li>
            <li>Transport and ride-hailing regulatory requirements</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">5.5 Vital Interests</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            In rare emergencies, we may process data to protect the vital interests of a user or another person, for example, sharing location data with emergency services during a safety incident.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">6. Data Sharing and Disclosure</h2>
          <p className="text-gray-600 mb-4 leading-relaxed font-medium">We do not sell your personal data to any third party.</p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We share your information only in the circumstances described below, and only with parties that have appropriate data protection measures in place.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">6.1 Within the Cloud Energy Group</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Your data may be shared between Cloud Energy Photoelectric Limited and its affiliated entities for the purposes of delivering integrated services, internal reporting, and compliance.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">6.2 Service Providers and Data Processors</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Payment processors (e.g., Paystack, Flutterwave) for fare processing and refunds</li>
            <li>Cloud infrastructure providers for data storage and hosting</li>
            <li>Identity verification platforms for driver and user KYC</li>
            <li>Mapping and navigation service providers for route planning</li>
            <li>Customer support and CRM platforms</li>
            <li>SMS and email communication service providers</li>
            <li>Analytics and crash reporting tools</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            All third-party processors are contractually bound to process data only on our instructions, maintain adequate security, and comply with applicable data protection laws.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">6.3 Business Partners</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            With your consent, we may share data with selected business partners for co-branded services, loyalty programmes, or integrated clean energy mobility offerings. You will be notified and given the option to opt out before any such sharing occurs.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">6.4 Legal Requirements</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Nigerian regulatory bodies (e.g., NITDA, FIRS, FRSC, CBN)</li>
            <li>Law enforcement agencies, courts, or government agencies with valid legal authority</li>
            <li>Compliance with anti-money laundering (AML) or counter-terrorism financing (CTF) obligations</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">6.5 Corporate Transactions</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            In the event of a merger, acquisition, restructuring, or sale of assets, your personal data may be transferred to the relevant successor entity. We will notify you of any such transfer and your rights in connection with it.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">6.6 Safety and Emergency Situations</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We may share location or contact data with emergency services or other users where necessary to protect safety, prevent imminent harm, or respond to an emergency during a trip.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">7. Data Storage, Security, and Retention</h2>
          
          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">7.1 Where We Store Your Data</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Your data is primarily stored on secure servers located in Nigeria. Where we use international cloud service providers, appropriate safeguards are in place to ensure equivalent data protection standards, as detailed in Section 11 (International Data Transfers).
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">7.2 Security Measures</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>End-to-end encryption for sensitive data in transit (TLS/SSL protocols)</li>
            <li>Encryption of personal data at rest</li>
            <li>Multi-factor authentication for system access</li>
            <li>Role-based access controls, ensuring staff access only the data necessary for their role</li>
            <li>Regular security audits, penetration testing, and vulnerability assessments</li>
            <li>Incident response procedures for data breach detection and notification</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            While we take every reasonable precaution, no method of data transmission over the internet is 100% secure. We encourage you to keep your account credentials confidential and notify us immediately if you suspect any unauthorised access to your account.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">7.3 Data Retention</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Active account data: Retained for the duration of your account and up to 3 years after account closure</li>
            <li>Transaction and ride history: Retained for 7 years to meet tax and financial regulatory requirements</li>
            <li>Driver identity and verification records: Retained for the duration of the driver relationship and 5 years thereafter</li>
            <li>Customer support communications: Retained for 2 years after the resolution of a matter</li>
            <li>Marketing consent records: Retained until consent is withdrawn, plus 1 year</li>
            <li>Anonymised analytics data: May be retained indefinitely as it cannot be linked to any individual</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Upon expiry of the applicable retention period, data is securely deleted or anonymised in accordance with our data destruction procedures.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">8. Location Data</h2>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Precise location is collected only when the App is active and a trip is in progress, or when you are searching for available rides nearby</li>
            <li>Background location access (when the app is not in use) is only enabled if you have expressly granted that permission on your device</li>
            <li>Drivers' location data is collected during active duty hours to optimise matching and navigation</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            You can revoke location permissions at any time through your device settings; however, this will limit the functionality of the App. We do not use your location data to build persistent profiles for advertising purposes, nor do we sell location data to third parties.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">9. Cookies and Tracking Technologies</h2>
          
          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">9.1 What Are Cookies?</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Cookies are small text files placed on your device when you visit our website. They help us recognize you, remember your preferences, and understand how you interact with our platform.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">9.2 Types of Cookies We Use</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-4">
            <li>
              <strong>Strictly Necessary Cookies:</strong> These are essential for the website to function. They enable core features such as login sessions, security, and navigation. You cannot opt out of these without affecting website functionality.
            </li>
            <li>
              <strong>Performance and Analytics Cookies:</strong> These collect anonymised information about how visitors use our website (e.g., pages visited, time spent) to help us improve performance. We use tools such as Google Analytics for this purpose.
            </li>
            <li>
              <strong>Functional Cookies:</strong> These remember your preferences (e.g., language settings, login details) to provide a more personalised experience.
            </li>
            <li>
              <strong>Marketing and Targeting Cookies:</strong> These track your online activity to help deliver more relevant advertising. They are only deployed with your explicit consent.
            </li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">9.3 Managing Cookies</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Using the cookie consent banner on our website</li>
            <li>Adjusting your browser settings to block or delete cookies</li>
            <li>Using browser privacy extensions</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Disabling certain cookies may affect the functionality of our website. Strictly necessary cookies cannot be disabled without impacting site operation.
          </p>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">9.4 Third-Party Tracking</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our website may include third-party tools (such as Google Analytics, Meta Pixel, or similar services) that set their own cookies. These third parties have their own privacy policies, which we encourage you to review.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">10. Your Rights as a Data Subject</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Under the NDPA 2023 and applicable data protection laws, you have the following rights in relation to your personal data. To exercise any of these rights, please contact us using the details in Section 14.
          </p>

          <div className="space-y-4 text-gray-600 mb-8">
            <div>
              <strong className="text-[#0a1628] block mb-1">10.1 Right of Access</strong>
              You have the right to request a copy of the personal data we hold about you, together with information about how we process it. We will respond within 30 days of receiving a verified request.
            </div>
            <div>
              <strong className="text-[#0a1628] block mb-1">10.2 Right to Rectification</strong>
              If any personal data we hold about you is inaccurate or incomplete, you have the right to request that we correct or update it without undue delay.
            </div>
            <div>
              <strong className="text-[#0a1628] block mb-1">10.3 Right to Erasure ("Right to Be Forgotten")</strong>
              You may request that we delete your personal data where: the data is no longer necessary, you have withdrawn consent, you have successfully objected, or the data was unlawfully processed. This right is not absolute and we may retain data for legal or business reasons.
            </div>
            <div>
              <strong className="text-[#0a1628] block mb-1">10.4 Right to Restrict Processing</strong>
              You may request that we temporarily halt processing while we investigate a dispute about accuracy or lawfulness.
            </div>
            <div>
              <strong className="text-[#0a1628] block mb-1">10.5 Right to Data Portability</strong>
              You may request that we provide your personal data in a structured, machine-readable format, or transfer it to another provider where technically feasible.
            </div>
            <div>
              <strong className="text-[#0a1628] block mb-1">10.6 Right to Object</strong>
              You have the right to object to processing based on legitimate interests or direct marketing. We will cease direct marketing immediately upon objection.
            </div>
            <div>
              <strong className="text-[#0a1628] block mb-1">10.7 Right to Withdraw Consent</strong>
              You may withdraw consent at any time without affecting processing carried out before the withdrawal.
            </div>
          </div>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">10.8 Right to Opt Out of Marketing</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Clicking the "unsubscribe" link in any email we send</li>
            <li>Adjusting notification preferences in your App settings</li>
            <li>Contacting us directly at privacy@cloudenergy.com.ng</li>
          </ul>

          <h3 className="text-xl font-clash font-semibold text-[#2883be] mt-6 mb-3">10.9 Right to Lodge a Complaint</h3>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>The Nigeria Data Protection Commission (NDPC) at www.ndpc.gov.ng</li>
            <li>Your local data protection supervisory authority, if you are located outside Nigeria</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We encourage you to contact us first so we can address your concern directly before escalating to a regulatory body.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">11. International Data Transfers</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Cloud Energy operates primarily in Nigeria. However, given the nature of cloud-based services and our use of international technology providers, your personal data may be transferred to, or accessed from, servers and personnel located outside Nigeria.
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Transfers to countries with adequate data protection laws as recognised by the NDPC</li>
            <li>Standard Contractual Clauses (SCCs) or equivalent binding data transfer agreements with service providers</li>
            <li>Ensuring third-party processors outside Nigeria are bound by data processing agreements that meet NDPA 2023 requirements</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            For users in the European Economic Area (EEA), the United Kingdom, or other jurisdictions with specific data transfer requirements, we undertake appropriate transfer mechanisms to ensure your data is protected to at least the standard required in your jurisdiction. We only transfer your data internationally where it is necessary for service delivery or where you have explicitly consented.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">12. Third-Party Links</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our website and the Cloud Ride App may contain links to third-party websites, social media platforms, or partner applications. These include, but are not limited to, payment gateways, mapping services, and social media sharing buttons.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We are not responsible for the privacy practices or content of these external platforms. Once you navigate away from our platforms, this Privacy Policy no longer applies. We strongly encourage you to review the privacy policy of any third-party site you visit. The presence of a link to a third-party website does not constitute endorsement by Cloud Energy of that website or its content.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">13. Children's Privacy</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our platforms and services are not directed at, or intended for use by, individuals under the age of 18 years. We do not knowingly collect personal data from children.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            If you are a parent or guardian and believe that your child has provided personal information to us without your consent, please contact us immediately at privacy@cloudenergy.com.ng. We will take prompt steps to delete such information from our records. In jurisdictions where the minimum age for digital consent differs from 18 years, we comply with the applicable local minimum age requirement.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">14. Updates to This Privacy Policy</h2>
          <ul className="list-disc pl-6 mb-4 text-gray-600 space-y-1">
            <li>Post the updated Policy on our website with a revised "Last Updated" date</li>
            <li>Notify registered users via email or in-app notification</li>
            <li>Where required by law, seek your renewed consent</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Your continued use of our website or the Cloud Ride App after any update constitutes your acknowledgement of the revised Policy. We encourage you to review this Policy periodically. The current version of this Policy supersedes all previous versions.
          </p>

          <h2 className="text-2xl font-clash font-bold text-[#0a1628] mt-12 mb-4">15. Contact Information</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            If you have any questions, concerns, or requests regarding this Privacy Policy or our data processing practices, please contact our dedicated Data Protection team:
          </p>

          <div className="bg-[#f4f6f9] p-6 rounded-xl border border-gray-200 mb-8 text-gray-700">
            <p className="font-semibold mb-2">Data Protection Officer (DPO)</p>
            <p className="mb-1">Cloud Energy Photoelectric Limited</p>
            <p className="mb-1"><strong>Website:</strong> <Link href="https://www.cloudenergy.com.ng" className="text-[#2883be] hover:underline">www.cloudenergy.com.ng</Link></p>
            <p className="mb-1"><strong>Email:</strong> <a href="mailto:inf@cloudenergy.com.ng" className="text-[#2883be] hover:underline">inf@cloudenergy.com.ng</a></p>
            <p><strong>Address:</strong> 191 Ikorodu Road, Palmgroove, Lagos Nigeria.</p>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            We aim to acknowledge all privacy related communications within 72 hours and resolve requests within 30 calendar days, in line with the NDPA 2023 and GDPR requirements.
          </p>

          <hr className="border-gray-200 mb-8" />

          <p className="text-sm text-gray-500 text-center">
            This Privacy Policy was prepared in compliance with the Nigeria Data Protection Act (NDPA) 2023, the Nigeria Data Protection Regulation (NDPR) 2019, and global best practices including the EU General Data Protection Regulation (GDPR). Cloud Energy Photoelectric Limited is committed to being a responsible and transparent data controller.
            <br /><br />
            © 2026 Cloud Energy Photoelectric Limited. All rights reserved.
          </p>

        </div>
      </section>
    </div>
  );
}