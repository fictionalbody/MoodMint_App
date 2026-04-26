import { Divider, Table, Typography } from "antd";
import type { TableColumnsType } from "antd";
import { useStyles } from "./privacy.page.styles";

const { Title, Paragraph, Text, Link } = Typography;

const boldRender = (val: string) => <Text strong>{val}</Text>;

interface SimpleRow {
  key: string;
  label: string;
  value: string;
}

interface ThreeColRow {
  key: string;
  col1: string;
  col2: string;
  col3: string;
}

interface ProviderRow {
  key: string;
  provider: string;
  purpose: string;
  data: string;
  url: string;
  linkText: string;
}

const cols21: TableColumnsType<SimpleRow> = [
  {
    title: "Data",
    dataIndex: "label",
    key: "label",
    width: "40%",
    render: boldRender,
  },
  { title: "How it is collected", dataIndex: "value", key: "value" },
];

const data21: SimpleRow[] = [
  {
    key: "1",
    label: "Email address",
    value: "During account registration and checkout",
  },
  {
    key: "2",
    label: "Password (hashed)",
    value: "During account registration",
  },
  {
    key: "3",
    label: "Onboarding quiz responses",
    value: "Goals, preferences, and wellness context entered during onboarding",
  },
  { key: "4", label: "Mood check-ins", value: "Daily mood ratings you submit" },
  {
    key: "5",
    label: "Emotion and feeling logs",
    value: "Emotion and feeling entries you submit",
  },
  {
    key: "6",
    label: "Journal entries (thoughts)",
    value: "Free-text reflections you write",
  },
];

const cols22: TableColumnsType<SimpleRow> = [
  {
    title: "Data",
    dataIndex: "label",
    key: "label",
    width: "40%",
    render: boldRender,
  },
  { title: "Purpose", dataIndex: "value", key: "value" },
];

const data22: SimpleRow[] = [
  {
    key: "1",
    label: "IP address",
    value: "Security, fraud prevention, country-level geolocation",
  },
  {
    key: "2",
    label: "Browser type and version",
    value: "Service delivery, compatibility",
  },
  {
    key: "3",
    label: "Device type and operating system",
    value: "Service delivery",
  },
  {
    key: "4",
    label: "Usage events",
    value:
      "Understanding how features are used (e.g., screens visited, actions taken)",
  },
  {
    key: "5",
    label: "Session data",
    value: "Authentication and session management",
  },
];

const cols3: TableColumnsType<ThreeColRow> = [
  { title: "Purpose", dataIndex: "col1", key: "col1" },
  { title: "Data Used", dataIndex: "col2", key: "col2" },
  { title: "Legal Basis", dataIndex: "col3", key: "col3" },
];

const data3: ThreeColRow[] = [
  {
    key: "1",
    col1: "Provide and operate the Service",
    col2: "All categories",
    col3: "Contractual necessity",
  },
  {
    key: "2",
    col1: "Authenticate and manage your account",
    col2: "Email, password",
    col3: "Contractual necessity",
  },
  {
    key: "3",
    col1: "Process your subscription payments",
    col2: "Email, payment data",
    col3: "Contractual necessity",
  },
  {
    key: "4",
    col1: "Generate AI-powered wellness feedback (weekly/monthly)",
    col2: "Mood, emotion, feeling, and onboarding data",
    col3: "Contractual necessity / Legitimate interest",
  },
  {
    key: "5",
    col1: "Send transactional emails (verification, OTP, payment confirmation)",
    col2: "Email",
    col3: "Contractual necessity",
  },
  {
    key: "6",
    col1: "Analyze usage patterns and improve the Service",
    col2: "Usage events, device data",
    col3: "Legitimate interest",
  },
  {
    key: "7",
    col1: "Send push notification reminders",
    col2: "Push subscription token",
    col3: "Consent",
  },
  {
    key: "8",
    col1: "Comply with legal obligations",
    col2: "As required",
    col3: "Legal obligation",
  },
];

const cols5: TableColumnsType<ProviderRow> = [
  {
    title: "Provider",
    dataIndex: "provider",
    key: "provider",
    render: boldRender,
  },
  { title: "Purpose", dataIndex: "purpose", key: "purpose" },
  { title: "Data Shared", dataIndex: "data", key: "data" },
  {
    title: "Privacy Link",
    key: "link",
    render: (_: unknown, row: ProviderRow) => (
      <Link href={row.url} target="_blank" rel="noopener noreferrer">
        {row.linkText}
      </Link>
    ),
  },
];

const data5: ProviderRow[] = [
  {
    key: "1",
    provider: "Paddle",
    purpose: "Payment processing and subscription management",
    data: "Email, payment method, subscription data",
    url: "https://paddle.com/legal",
    linkText: "paddle.com/legal",
  },
  {
    key: "2",
    provider: "Google Analytics 4",
    purpose: "Usage analytics",
    data: "Anonymized usage events, device data",
    url: "https://policies.google.com/privacy",
    linkText: "policies.google.com",
  },
  {
    key: "3",
    provider: "Amplitude",
    purpose: "Product analytics",
    data: "Anonymized usage events, user identifier",
    url: "https://amplitude.com/privacy",
    linkText: "amplitude.com/privacy",
  },
  {
    key: "4",
    provider: "Google Gemini",
    purpose: "AI-generated wellness feedback",
    data: "Pseudonymized mood and emotion data",
    url: "https://policies.google.com/privacy",
    linkText: "policies.google.com",
  },
  {
    key: "5",
    provider: "Zoho Mail",
    purpose: "Transactional email delivery",
    data: "Email address, email content",
    url: "https://www.zoho.com/privacy.html",
    linkText: "zoho.com/privacy",
  },
  {
    key: "6",
    provider: "Railway",
    purpose: "Backend infrastructure and database hosting",
    data: "All app data (encrypted at rest and in transit)",
    url: "https://railway.app/legal/privacy",
    linkText: "railway.app/legal/privacy",
  },
  {
    key: "7",
    provider: "Vercel",
    purpose: "Frontend hosting and delivery",
    data: "Usage data, IP address",
    url: "https://vercel.com/legal/privacy-policy",
    linkText: "vercel.com/legal/privacy-policy",
  },
];

const cols6: TableColumnsType<SimpleRow> = [
  {
    title: "Type",
    dataIndex: "label",
    key: "label",
    width: "40%",
    render: boldRender,
  },
  { title: "Purpose", dataIndex: "value", key: "value" },
];

const data6: SimpleRow[] = [
  {
    key: "1",
    label: "Local Storage / IndexedDB",
    value:
      "Persisting app state, user preferences, and offline PWA functionality",
  },
  { key: "2", label: "Session cookies", value: "JWT-based authentication" },
  {
    key: "3",
    label: "Analytics cookies",
    value:
      "Google Analytics 4 and Amplitude use cookies and identifiers to track sessions and usage patterns",
  },
];

const cols7: TableColumnsType<SimpleRow> = [
  {
    title: "Data Type",
    dataIndex: "label",
    key: "label",
    width: "45%",
    render: boldRender,
  },
  { title: "Retention Period", dataIndex: "value", key: "value" },
];

const data7: SimpleRow[] = [
  {
    key: "1",
    label: "Account data (email, password)",
    value: "Until account deletion, then promptly deleted",
  },
  {
    key: "2",
    label: "Mood, emotion, feeling, and journal data",
    value: "Until account deletion, then promptly deleted",
  },
  {
    key: "3",
    label: "Onboarding quiz responses",
    value: "Until account deletion, then promptly deleted",
  },
  {
    key: "4",
    label: "Analytics events (GA4)",
    value: "14 months (Google Analytics default)",
  },
  {
    key: "5",
    label: "Analytics events (Amplitude)",
    value: "Per Amplitude's standard retention policy",
  },
  {
    key: "6",
    label: "Payment records",
    value:
      "Retained by Paddle per their policies and applicable financial regulations (typically 7 years)",
  },
  {
    key: "7",
    label: "Push notification tokens",
    value: "Until you revoke permission or your account is deleted",
  },
];

const TABLE_PROPS = { pagination: false, style: { marginBottom: 16 } } as const;

export const PrivacyPage: React.FC = () => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Typography>
        <Title>Privacy Policy</Title>
        <Paragraph>
          <Text strong>Last Updated: April 25, 2026</Text>
        </Paragraph>
        <Paragraph>
          This Privacy Policy explains what personal data MoodPhant collects,
          how we use it, with whom we share it, and your rights regarding it.
        </Paragraph>
        <Paragraph>
          MoodPhant is a wellness Progressive Web App available at{" "}
          <Link
            href="https://moodphant.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://moodphant.com
          </Link>
          , operated by an individual entrepreneur registered in Ukraine
          (&ldquo;MoodPhant&rdquo; / &ldquo;we&rdquo; / &ldquo;us&rdquo; /
          &ldquo;our&rdquo;).
        </Paragraph>
        <Paragraph>
          By using the Service, you confirm that you have read and understood
          this Privacy Policy.
        </Paragraph>

        <Divider />

        <Title level={2}>1. Data Controller</Title>
        <Paragraph>
          The data controller responsible for your personal data is:
        </Paragraph>
        <Paragraph>
          <Text strong>MoodPhant</Text>
          <br />
          Operated by <Text strong>Andrii Moskalenko</Text>, individual
          entrepreneur, Ukraine
          <br />
          Email:{" "}
          <Link href="mailto:support@moodphant.com">support@moodphant.com</Link>
          <br />
          Website:{" "}
          <Link
            href="https://moodphant.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://moodphant.com
          </Link>
        </Paragraph>

        <Divider />

        <Title level={2}>2. Information We Collect</Title>

        <Title level={4}>2.1 Information You Provide</Title>
        <Table columns={cols21} dataSource={data21} {...TABLE_PROPS} />

        <Title level={4}>2.2 Automatically Collected Information</Title>
        <Table columns={cols22} dataSource={data22} {...TABLE_PROPS} />

        <Title level={4}>2.3 Push Notification Tokens</Title>
        <Paragraph>
          If you opt in to push notifications, we store a browser push
          subscription token (endpoint URL and encryption keys) to deliver daily
          reminders. Push notifications are implemented using the{" "}
          <Text strong>Web Push API (VAPID)</Text> and are processed entirely on
          our own infrastructure — no third-party push service is used.
        </Paragraph>
        <Paragraph>
          You can revoke push notification permission at any time in your
          browser settings.
        </Paragraph>

        <Divider />

        <Title level={2}>3. How We Use Your Information</Title>
        <Table columns={cols3} dataSource={data3} {...TABLE_PROPS} />
        <Paragraph>
          We <Text strong>do not</Text> sell your personal data. We{" "}
          <Text strong>do not</Text> send marketing emails.
        </Paragraph>

        <Divider />

        <Title level={2}>4. AI-Powered Feedback Processing</Title>
        <Paragraph>
          MoodPhant uses <Text strong>Google Gemini</Text>, a large language
          model provided by Google LLC, to generate personalized weekly and
          monthly wellness feedback.
        </Paragraph>
        <Paragraph>
          To generate feedback, your mood ratings, emotion and feeling logs, and
          relevant onboarding data are sent to the Google Gemini API. This data
          is <Text strong>pseudonymized</Text> before transmission — it is
          associated with an internal user identifier, not directly with your
          name or email address.
        </Paragraph>
        <Paragraph>
          Google processes this data as a data processor on our behalf, subject
          to Google&apos;s data processing terms and privacy policies.
        </Paragraph>
        <Paragraph>
          <Text strong>
            Google does not use your data to train or improve its AI models
          </Text>{" "}
          under our agreement.
        </Paragraph>
        <Paragraph>
          For more information, see{" "}
          <Link
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google&apos;s Privacy Policy
          </Link>
          .
        </Paragraph>

        <Divider />

        <Title level={2}>5. Third-Party Service Providers</Title>
        <Paragraph>
          We share limited personal data with the following third-party
          processors to operate the Service:
        </Paragraph>
        <Table columns={cols5} dataSource={data5} {...TABLE_PROPS} />
        <Paragraph>
          All service providers are bound by data processing agreements and
          applicable data protection law.
        </Paragraph>

        <Divider />

        <Title level={2}>6. Cookies and Local Storage</Title>
        <Paragraph>
          MoodPhant uses the following client-side storage mechanisms:
        </Paragraph>
        <Table columns={cols6} dataSource={data6} {...TABLE_PROPS} />
        <Paragraph>
          You can control or disable cookies through your browser settings.
          Disabling cookies may affect authentication and analytics features.
        </Paragraph>

        <Divider />

        <Title level={2}>7. Data Retention</Title>
        <Table columns={cols7} dataSource={data7} {...TABLE_PROPS} />
        <Paragraph>
          When you delete your account, we will delete or anonymize your
          personal data within a reasonable time, except where we are legally
          required to retain certain records (e.g., financial and tax records
          related to payments).
        </Paragraph>

        <Divider />

        <Title level={2}>8. Your Privacy Rights</Title>
        <Paragraph>
          Regardless of your location, you have the following rights:
        </Paragraph>
        <ul>
          <li>
            <Text strong>Access</Text> — Request a copy of the personal data we
            hold about you
          </li>
          <li>
            <Text strong>Correction</Text> — Request correction of inaccurate or
            incomplete data
          </li>
          <li>
            <Text strong>Erasure</Text> — Request deletion of your personal data
            (&ldquo;right to be forgotten&rdquo;)
          </li>
          <li>
            <Text strong>Portability</Text> — Receive your personal data in a
            machine-readable format
          </li>
          <li>
            <Text strong>Restriction</Text> — Request that we limit processing
            of your data in certain circumstances
          </li>
          <li>
            <Text strong>Objection</Text> — Object to processing based on
            legitimate interest
          </li>
          <li>
            <Text strong>Withdraw Consent</Text> — Withdraw consent for
            processing based on consent (e.g., push notifications) at any time
          </li>
        </ul>
        <Paragraph>
          To exercise any of these rights, contact us at{" "}
          <Link href="mailto:support@moodphant.com">
            <Text strong>support@moodphant.com</Text>
          </Link>
          . We will respond within <Text strong>30 days</Text>.
        </Paragraph>

        <Divider />

        <Title level={2}>9. European Economic Area (EEA) — GDPR Rights</Title>
        <Paragraph>
          If you are located in the EEA, you have the rights listed in Section 8
          under the{" "}
          <Text strong>General Data Protection Regulation (GDPR)</Text>.
        </Paragraph>
        <Paragraph>
          The legal bases for our processing are described in Section 3.
        </Paragraph>
        <Paragraph>
          <Text strong>International Transfers:</Text> Your data may be
          transferred to and processed in countries outside the EEA (including
          the United States), where our service providers operate. We ensure
          appropriate safeguards are in place for such transfers, including{" "}
          <Text strong>Standard Contractual Clauses (SCCs)</Text> approved by
          the European Commission where applicable.
        </Paragraph>
        <Paragraph>
          Ukraine has been recognized by the European Commission as providing an
          adequate level of data protection, which facilitates data transfers
          between the EEA and our operations in Ukraine.
        </Paragraph>
        <Paragraph>
          You have the right to lodge a complaint with your local{" "}
          <Text strong>data protection supervisory authority</Text> if you
          believe your rights under GDPR have been violated. We encourage you to
          contact us first so we can try to resolve your concern directly.
        </Paragraph>

        <Divider />

        <Title level={2}>10. California Residents — CCPA Rights</Title>
        <Paragraph>
          If you are a resident of California, you have the following additional
          rights under the{" "}
          <Text strong>California Consumer Privacy Act (CCPA)</Text>:
        </Paragraph>
        <ul>
          <li>
            <Text strong>Right to Know</Text> — Request disclosure of the
            categories and specific pieces of personal information we have
            collected about you, the categories of sources, the business or
            commercial purpose for collection, and the categories of third
            parties with whom we share it.
          </li>
          <li>
            <Text strong>Right to Delete</Text> — Request deletion of personal
            information we have collected from you, subject to certain
            exceptions.
          </li>
          <li>
            <Text strong>Right to Correct</Text> — Request correction of
            inaccurate personal information.
          </li>
          <li>
            <Text strong>Right Not to Be Discriminated Against</Text> — We will
            not discriminate against you for exercising your CCPA rights.
          </li>
        </ul>
        <Paragraph>
          <Text strong>We do not sell or share personal information</Text> for
          cross-context behavioral advertising purposes.
        </Paragraph>
        <Paragraph>
          <Text strong>Categories of personal information collected:</Text>
        </Paragraph>
        <ul>
          <li>Identifiers (email address)</li>
          <li>
            Internet or other electronic network activity (usage data, device
            data)
          </li>
          <li>
            Wellness and behavioral data (mood, emotion, feeling, and journal
            entries)
          </li>
          <li>
            Inferences drawn from the above to create a profile (AI-generated
            feedback)
          </li>
        </ul>
        <Paragraph>
          To submit a CCPA request, contact us at{" "}
          <Link href="mailto:support@moodphant.com">
            <Text strong>support@moodphant.com</Text>
          </Link>{" "}
          with the subject line &ldquo;California Privacy Rights Request&rdquo;.
        </Paragraph>

        <Divider />

        <Title level={2}>11. Children&apos;s Privacy</Title>
        <Paragraph>
          MoodPhant is intended for users who are{" "}
          <Text strong>18 years of age or older</Text>. We do not knowingly
          collect personal data from anyone under 18. If we become aware that we
          have inadvertently collected data from a person under 18, we will
          delete it promptly.
        </Paragraph>
        <Paragraph>
          If you believe a person under 18 has provided us with personal data,
          please contact us at{" "}
          <Link href="mailto:support@moodphant.com">support@moodphant.com</Link>
          .
        </Paragraph>

        <Divider />

        <Title level={2}>12. Data Security</Title>
        <Paragraph>
          We implement industry-standard security measures to protect your
          personal data, including:
        </Paragraph>
        <ul>
          <li>HTTPS/TLS encryption for all data in transit</li>
          <li>Password hashing (bcrypt or equivalent)</li>
          <li>
            JWT-based authentication with access token and refresh token
            rotation
          </li>
          <li>Pseudonymization of data sent to AI processing services</li>
          <li>Access controls and authentication on all infrastructure</li>
        </ul>
        <Paragraph>
          No method of transmission over the internet is 100% secure. While we
          strive to protect your personal data, we cannot guarantee absolute
          security.
        </Paragraph>

        <Divider />

        <Title level={2}>13. How to Delete Your Account</Title>
        <Paragraph>
          To request deletion of your account and personal data, please contact
          us at{" "}
          <Link href="mailto:support@moodphant.com">
            <Text strong>support@moodphant.com</Text>
          </Link>{" "}
          with the subject line &ldquo;Account Deletion Request&rdquo;. We will
          process your request and confirm deletion within{" "}
          <Text strong>30 days</Text>.
        </Paragraph>
        <Paragraph>
          Please note that deleting your account does not cancel an active
          subscription. You must cancel your subscription separately through the
          Paddle Customer Portal at{" "}
          <Link
            href="https://customer.paddle.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://customer.paddle.com
          </Link>
          .
        </Paragraph>

        <Divider />

        <Title level={2}>14. &ldquo;Do Not Track&rdquo; Signals</Title>
        <Paragraph>
          Our Service does not currently respond to browser &ldquo;Do Not
          Track&rdquo; signals. To understand how third-party analytics
          providers handle such signals, please refer to their respective
          privacy policies.
        </Paragraph>

        <Divider />

        <Title level={2}>15. Changes to This Policy</Title>
        <Paragraph>
          We may update this Privacy Policy from time to time. If we make
          material changes, we will notify you via email or an in-app notice at
          least <Text strong>14 days</Text> before the changes take effect.
          Continued use of the Service after the effective date constitutes
          acceptance of the updated policy.
        </Paragraph>

        <Divider />

        <Title level={2}>16. Contact</Title>
        <Paragraph>
          For any questions, concerns, or privacy rights requests, please
          contact us:
        </Paragraph>
        <Paragraph>
          <Text strong>MoodPhant</Text>
          <br />
          Email:{" "}
          <Link href="mailto:support@moodphant.com">support@moodphant.com</Link>
          <br />
          Website:{" "}
          <Link
            href="https://moodphant.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://moodphant.com
          </Link>
        </Paragraph>
      </Typography>
    </div>
  );
};
