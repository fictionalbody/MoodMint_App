import { Divider, Typography } from "antd";
import { useStyles } from "./terms.page.styles";

const { Title, Paragraph, Text, Link } = Typography;

export const TermsPage: React.FC = () => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Typography>
        <Title>Terms of Service</Title>
        <Paragraph>
          <Text strong>Last Updated: April 25, 2026</Text>
        </Paragraph>
        <Paragraph>
          These Terms of Service (the &ldquo;Terms&rdquo; / the
          &ldquo;Agreement&rdquo;) are an agreement between MoodPhant, a
          wellness application operated by an individual entrepreneur registered
          in Ukraine (&ldquo;MoodPhant&rdquo; / &ldquo;we&rdquo; /
          &ldquo;us&rdquo; / &ldquo;our&rdquo;), and any individual who accesses
          or uses the Service (the &ldquo;User&rdquo; / &ldquo;you&rdquo;).
        </Paragraph>
        <Paragraph>
          MoodPhant is available at{" "}
          <Link
            href="https://moodphant.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://moodphant.com
          </Link>{" "}
          and related subdomains (the &ldquo;Website&rdquo; / the
          &ldquo;App&rdquo;).
        </Paragraph>
        <Paragraph>
          By accessing or using the Service, you confirm that you have read,
          understood, and agree to be bound by these Terms. If you do not agree,
          you must stop using the Service immediately.
        </Paragraph>
        <Paragraph>
          MoodPhant is operated by <Text strong>Andrii Moskalenko</Text>,
          individual entrepreneur, Ukraine.
        </Paragraph>

        <div>
          <Paragraph>
            <Text strong>Notice:</Text> These Terms contain important
            disclaimers of warranties and limitations of liability. Please read
            them carefully, particularly Sections 8 and 9.
          </Paragraph>
        </div>

        <Paragraph>
          All policies that may be adopted or introduced by us from time to
          time, including the Privacy Policy, constitute an integral part of
          this Agreement and are incorporated herein by reference.
        </Paragraph>

        <Divider />

        <Title level={2}>1. Description of Service</Title>
        <Paragraph>
          MoodPhant is a wellness Progressive Web Application (PWA) that
          provides:
        </Paragraph>
        <ul>
          <li>Daily mood and emotion check-ins</li>
          <li>Reflective journaling</li>
          <li>Mood analytics and personal insights</li>
          <li>AI-generated weekly and monthly wellness feedback</li>
          <li>Personalized onboarding</li>
          <li>Push notification reminders (opt-in)</li>
        </ul>
        <Paragraph>
          Access to certain features requires creating an account and purchasing
          a subscription.
        </Paragraph>

        <Divider />

        <Title level={2}>2. Eligibility</Title>
        <Paragraph>
          You must be at least <Text strong>18 years of age</Text> to use
          MoodPhant. By using the Service, you represent and warrant that you
          meet this requirement and have the legal capacity to enter into this
          Agreement.
        </Paragraph>

        <Divider />

        <Title level={2}>3. Account Registration</Title>
        <Paragraph>
          To access the Service, you must register an account by providing a
          valid email address and creating a password. You may also be required
          to complete an onboarding questionnaire.
        </Paragraph>
        <Paragraph>You agree to:</Paragraph>
        <ul>
          <li>Provide accurate and complete information during registration</li>
          <li>Keep your account credentials confidential</li>
          <li>
            Notify us immediately of any unauthorized use of your account at{" "}
            <Link href="mailto:support@moodphant.com">
              support@moodphant.com
            </Link>
          </li>
          <li>
            Take responsibility for all activity that occurs under your account
          </li>
        </ul>
        <Paragraph>
          We reserve the right to suspend or terminate your account if we
          reasonably suspect a breach of these Terms.
        </Paragraph>

        <Divider />

        <Title level={2}>4. Important Wellness Disclaimer</Title>
        <Paragraph>
          MoodPhant is a{" "}
          <Text strong>wellness and self-reflection tool only</Text>.
        </Paragraph>
        <Paragraph>
          <Text strong>
            MoodPhant does not provide medical advice, mental health diagnosis,
            therapy, counseling, or any form of healthcare service.
          </Text>{" "}
          The content and AI-generated feedback provided through the Service are
          for informational and personal wellness purposes only and are not a
          substitute for professional medical or psychological advice,
          diagnosis, or treatment.
        </Paragraph>
        <Paragraph>
          If you are experiencing a mental health crisis or medical emergency,
          please contact a licensed healthcare professional or local emergency
          services immediately.
        </Paragraph>
        <Paragraph>By using MoodPhant, you acknowledge that:</Paragraph>
        <ul>
          <li>The Service is not a medical device or clinical tool</li>
          <li>
            AI-generated feedback is automated and may not reflect your
            individual circumstances
          </li>
          <li>
            You take full responsibility for any decisions made based on
            information provided through the Service
          </li>
          <li>
            Your use of the Service does not create a therapist-patient or
            doctor-patient relationship
          </li>
        </ul>

        <Divider />

        <Title level={2}>5. License and Restrictions</Title>
        <Paragraph>
          Subject to your compliance with these Terms, we grant you a limited,
          non-exclusive, non-transferable, non-sublicensable license to access
          and use the Service for your own personal, non-commercial purposes.
        </Paragraph>
        <Paragraph>You agree not to:</Paragraph>
        <ul>
          <li>
            Copy, reproduce, distribute, or create derivative works of any part
            of the Service
          </li>
          <li>
            Reverse-engineer, decompile, or disassemble any software component
            of the Service
          </li>
          <li>
            Use automated tools (bots, scrapers, spiders) to access the Service
          </li>
          <li>
            Attempt to gain unauthorized access to any system, account, or data
          </li>
          <li>
            Use the Service for any unlawful purpose or in violation of any
            applicable law
          </li>
          <li>
            Circumvent any security features or access controls of the Service
          </li>
          <li>
            Resell, sublicense, or commercially exploit the Service in any way
          </li>
        </ul>

        <Divider />

        <Title level={2}>6. AI-Generated Content</Title>
        <Paragraph>
          MoodPhant uses Google Gemini, a third-party artificial intelligence
          service, to generate personalized weekly and monthly wellness feedback
          based on your mood and emotion data.
        </Paragraph>
        <Paragraph>You acknowledge that:</Paragraph>
        <ul>
          <li>
            AI-generated feedback is automated and not reviewed by a human
            before delivery
          </li>
          <li>
            Feedback is based solely on the data you provide and may not be
            accurate or complete
          </li>
          <li>AI-generated content is not professional advice of any kind</li>
          <li>
            We are not liable for any decisions you make based on AI-generated
            content
          </li>
        </ul>
        <Paragraph>
          For more information on how your data is processed by AI, see our
          Privacy Policy.
        </Paragraph>

        <Divider />

        <Title level={2}>7. Subscription Fees and Payment</Title>

        <Title level={4}>7.1 General</Title>
        <Paragraph>
          Access to MoodPhant&apos;s full features requires a paid subscription.
          Subscriptions are available on monthly and yearly billing cycles.
          Pricing is displayed at the time of purchase and may change with prior
          notice.
        </Paragraph>

        <Title level={4}>7.2 Billing and Auto-Renewal</Title>
        <Paragraph>
          Subscriptions automatically renew at the end of each billing period
          unless cancelled. By subscribing, you authorize us (or our payment
          processor, Paddle) to charge the applicable fee to your selected
          payment method on each renewal date.
        </Paragraph>

        <Title level={4}>7.3 Free Trial</Title>
        <Paragraph>
          We do not currently offer a free trial period. If we introduce a free
          trial in the future, details will be clearly disclosed at the time of
          the offer. Unless you cancel before the trial ends, your subscription
          will automatically convert to a paid plan.
        </Paragraph>

        <Title level={4}>7.4 Payment Processing</Title>
        <Paragraph>
          All payments are processed by{" "}
          <Text strong>
            Paddle (
            <Link
              href="https://paddle.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://paddle.com
            </Link>
            )
          </Text>
          , our authorized reseller and merchant of record. By subscribing, you
          agree to Paddle&apos;s applicable terms of service. We do not store
          your payment card details.
        </Paragraph>

        <Title level={4}>7.5 Subscription Management and Cancellation</Title>
        <Paragraph>
          You may manage and cancel your subscription at any time through the{" "}
          <Text strong>Paddle Customer Portal</Text> at{" "}
          <Link
            href="https://customer.paddle.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://customer.paddle.com
          </Link>
          . A link to the portal will also be available in your account
          settings.
        </Paragraph>
        <Paragraph>
          Cancellation takes effect at the end of the current billing period.
          You will retain access to the Service until the period expires.
        </Paragraph>
        <Paragraph>
          Deleting the App or your account does not automatically cancel your
          subscription. You must cancel through the Paddle Customer Portal.
        </Paragraph>

        <Title level={4}>7.6 No Refunds</Title>
        <Paragraph>
          All subscription purchases are final and non-refundable, except as
          required by mandatory provisions of applicable law.
        </Paragraph>
        <Paragraph>
          <Text strong>European Economic Area (EEA) Users:</Text> Under EU
          consumer law, you have a 14-day right of withdrawal from digital
          service contracts. However, by completing your purchase and gaining
          immediate access to the Service, you expressly request and consent to
          the immediate supply of the Service and acknowledge that you thereby
          lose your right of withdrawal pursuant to Article 16(m) of the EU
          Consumer Rights Directive. If you have not yet accessed the Service
          and wish to withdraw, please contact us at{" "}
          <Link href="mailto:support@moodphant.com">support@moodphant.com</Link>{" "}
          within 14 days of purchase.
        </Paragraph>

        <Title level={4}>7.7 Failed Payments</Title>
        <Paragraph>
          If a payment fails, we may suspend or terminate your access to premium
          features. We may make reasonable efforts to notify you of failed
          payments, but are not obligated to do so.
        </Paragraph>

        <Divider />

        <Title level={2}>8. Disclaimers of Warranties</Title>
        <Paragraph>
          TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE IS
          PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;
          BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED,
          INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY,
          FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
        </Paragraph>
        <Paragraph>WE DO NOT WARRANT THAT:</Paragraph>
        <ul>
          <li>THE SERVICE WILL MEET YOUR REQUIREMENTS OR EXPECTATIONS</li>
          <li>
            THE SERVICE WILL BE UNINTERRUPTED, TIMELY, SECURE, OR ERROR-FREE
          </li>
          <li>
            ANY RESULTS OBTAINED THROUGH THE SERVICE WILL BE ACCURATE OR
            RELIABLE
          </li>
          <li>ANY ERRORS IN THE SERVICE WILL BE CORRECTED</li>
        </ul>

        <Divider />

        <Title level={2}>9. Limitation of Liability</Title>
        <Paragraph>
          TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, MOODPHANT SHALL NOT
          BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
          PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY
          TO USE THE SERVICE, INCLUDING BUT NOT LIMITED TO LOSS OF DATA, LOSS OF
          PROFITS, OR EMOTIONAL DISTRESS, EVEN IF WE HAVE BEEN ADVISED OF THE
          POSSIBILITY OF SUCH DAMAGES.
        </Paragraph>
        <Paragraph>
          OUR TOTAL AGGREGATE LIABILITY TO YOU FOR ALL CLAIMS ARISING FROM OR
          RELATED TO THESE TERMS OR YOUR USE OF THE SERVICE SHALL NOT EXCEED THE
          TOTAL FEES YOU PAID TO US IN THE TWELVE (12) MONTHS PRECEDING THE
          CLAIM.
        </Paragraph>
        <Paragraph>
          Nothing in these Terms limits liability that cannot be excluded under
          applicable mandatory law, including consumer protection laws of your
          country of residence.
        </Paragraph>

        <Divider />

        <Title level={2}>10. Indemnification</Title>
        <Paragraph>
          To the fullest extent permitted by applicable law, you agree to
          indemnify, defend, and hold harmless MoodPhant and its operators,
          affiliates, officers, agents, and employees from and against any
          claims, liabilities, damages, losses, and expenses, including
          reasonable legal fees, arising out of or in any way connected with:
        </Paragraph>
        <ul>
          <li>Your access to or use of the Service</li>
          <li>Your violation of these Terms</li>
          <li>Your violation of any third-party rights</li>
        </ul>

        <Divider />

        <Title level={2}>11. User Content</Title>
        <Paragraph>
          You retain ownership of any content you submit to the Service,
          including journal entries, mood logs, and onboarding responses
          (&ldquo;User Content&rdquo;).
        </Paragraph>
        <Paragraph>
          By submitting User Content, you grant us a limited, worldwide license
          to store and process that content solely for the purpose of providing
          the Service to you, including generating AI-powered feedback.
        </Paragraph>
        <Paragraph>
          You represent and warrant that your User Content does not violate any
          applicable law or third-party rights.
        </Paragraph>

        <Divider />

        <Title level={2}>12. Acceptable Use</Title>
        <Paragraph>
          You agree to use the Service only for lawful personal wellness
          purposes. You agree not to upload, transmit, or distribute any content
          that is unlawful, harmful, abusive, defamatory, or otherwise
          objectionable.
        </Paragraph>

        <Divider />

        <Title level={2}>13. Termination</Title>

        <Title level={4}>13.1 Termination by Us</Title>
        <Paragraph>
          We may suspend or terminate your account and access to the Service at
          any time, with or without notice, if we reasonably believe you have
          violated these Terms, for security reasons, or in the event of
          prolonged inactivity.
        </Paragraph>

        <Title level={4}>13.2 Termination by You</Title>
        <Paragraph>
          You may terminate your account at any time by contacting us at{" "}
          <Link href="mailto:support@moodphant.com">support@moodphant.com</Link>
          . Upon receiving your request, we will delete your account and
          associated personal data in accordance with our Privacy Policy.
        </Paragraph>
        <Paragraph>
          Please note that terminating your account does not automatically
          cancel an active subscription. You must cancel your subscription
          separately through the Paddle Customer Portal.
        </Paragraph>

        <Divider />

        <Title level={2}>14. Changes to the Service</Title>
        <Paragraph>
          We reserve the right to modify, suspend, or discontinue the Service
          (or any part of it) at any time with or without notice. We are not
          liable to you for any modification, suspension, or discontinuation of
          the Service.
        </Paragraph>

        <Divider />

        <Title level={2}>15. Changes to These Terms</Title>
        <Paragraph>
          We may update these Terms from time to time. We will notify you of
          material changes by posting a notice on the Website or by sending an
          email to your registered address at least <Text strong>14 days</Text>{" "}
          before the changes take effect.
        </Paragraph>
        <Paragraph>
          Your continued use of the Service after the effective date of changes
          constitutes your acceptance of the updated Terms.
        </Paragraph>

        <Divider />

        <Title level={2}>16. Governing Law</Title>
        <Paragraph>
          These Terms are governed by the laws of <Text strong>Ukraine</Text>,
          without regard to its conflict of law provisions.
        </Paragraph>
        <Paragraph>
          If you are a consumer resident in the{" "}
          <Text strong>European Economic Area (EEA)</Text>, nothing in these
          Terms limits the mandatory consumer protection rights available to you
          under the laws of your country of residence.
        </Paragraph>
        <Paragraph>
          Any disputes not resolved informally shall be submitted to the
          competent courts of Ukraine. EEA consumers may also bring disputes
          before the competent courts of their country of habitual residence.
        </Paragraph>

        <Divider />

        <Title level={2}>17. Severability</Title>
        <Paragraph>
          If any provision of these Terms is found to be invalid or
          unenforceable, that provision will be modified to the minimum extent
          necessary to make it enforceable, and the remaining provisions will
          continue in full force and effect.
        </Paragraph>

        <Divider />

        <Title level={2}>18. Entire Agreement</Title>
        <Paragraph>
          These Terms, together with our Privacy Policy, constitute the entire
          agreement between you and MoodPhant regarding the subject matter
          herein and supersede all prior agreements or understandings.
        </Paragraph>

        <Divider />

        <Title level={2}>19. Contact</Title>
        <Paragraph>
          For questions about these Terms, please contact us:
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
