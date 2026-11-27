
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const genesysRecords = {
  // 1. CURRENT - 2 LOANS
  '+918208443448': {
    customer_type: 'Current',
    multiple_loan_flag: 'Yes',
    loan_count: 2,
    first_name: 'Vikram',
    last_name: 'Deshmukh',
    CallerAni: '+918208443448',
    email_address: 'vikram.deshmukh@example.com',
    DOB: '1986-08-19',
    ssn: '6412',
    address: '402 Maplewood Ave',
    city: 'Austin',
    state: 'TX',
    postal_code: '78704',
    dnc_flag: 'No',
    sms_opt_out_status: 'Opted-In',
    merchant_name: 'SunPower Solar Solutions',
    merchant_provider_name: 'GreenSky Finance',
    merchant_store: 'Austin South #12',
    // Primary Loan (Populates top-level Scripter variables directly)
    loan_id: 'LN-441001',
    loan_status: 'Current',
    loan_amount: '28000.00',
    loan_funded_date: '02/15/2025',
    loan_maturity_date: '02/15/2030',
    payment_frequency: 'Monthly',
    next_due_date: '12/15/2026',
    next_due_amount: '540.00',
    interest_rate: '7.49',
    daily_per_diem: '4.85',
    late_fee: '0.00',
    nsf_fee: '0.00',
    welcome_call_attempted: 'Completed',
    product_type: '12-Month Same-As-Cash',
    promo_term: '12 Months',
    promo_end_date: '02/15/2026',
    promo_payoff_amount: '0.00',
    min_payment_due: '540.00',
    equal_monthly_payment: '540.00',
    sac_cancelled_flag: 'No',
    autopay_status: 'Active',
    payment_method: 'ACH Checking',
    payment_method_last_4: '9021',
    loan_modification_type: 'None',
    loan_modification_date: 'N/A',
    case_id: 'CS-20411',
    case_status: 'Closed',
    case_category: 'Billing Inquiry',
    ptp_status: 'None',
    ptp_amount: '0.00',
    ptp_date: 'N/A',
    promise_kept_date: 'N/A',
    promise_broken_date: 'N/A',
    last_transaction_date: '11/15/2026',
    last_transaction_amount: '540.00',
    last_transaction_status: 'Cleared',
    failure_reason: 'None',
    // Full Loans Array (For multi-loan selector / dropdown)
    loans: [
      {
        loan_id: 'LN-441001',
        loan_status: 'Current',
        loan_amount: '28000.00',
        loan_funded_date: '02/15/2025',
        loan_maturity_date: '02/15/2030',
        payment_frequency: 'Monthly',
        next_due_date: '12/15/2026',
        next_due_amount: '540.00',
        interest_rate: '7.49',
        daily_per_diem: '4.85',
        late_fee: '0.00',
        nsf_fee: '0.00',
        product_type: '12-Month Same-As-Cash',
        autopay_status: 'Active'
      },
      {
        loan_id: 'LN-441002',
        loan_status: 'Current',
        loan_amount: '9500.00',
        loan_funded_date: '07/01/2025',
        loan_maturity_date: '07/01/2028',
        payment_frequency: 'Monthly',
        next_due_date: '12/01/2026',
        next_due_amount: '295.00',
        interest_rate: '8.99',
        daily_per_diem: '1.92',
        late_fee: '0.00',
        nsf_fee: '0.00',
        product_type: 'Standard Installment',
        autopay_status: 'Active'
      }
    ]
  },

  // 2. CURRENT - 1 LOAN
  '+919820112233': {
    customer_type: 'Current',
    multiple_loan_flag: 'No',
    loan_count: 1,
    first_name: 'Priya',
    last_name: 'Patel',
    CallerAni: '+919820112233',
    email_address: 'priya.patel@example.com',
    DOB: '1988-11-02',
    ssn: '7390',
    address: '1204 Oak Ridge Blvd',
    city: 'Dallas',
    state: 'TX',
    postal_code: '75201',
    dnc_flag: 'No',
    sms_opt_out_status: 'Opted-In',
    merchant_name: 'HomeDepot Remodeling',
    merchant_provider_name: 'ServiceFinance Co',
    merchant_store: 'Dallas Galleria #104',
    loan_id: 'LN-558291',
    loan_status: 'Current',
    loan_amount: '22000.00',
    loan_funded_date: '03/10/2025',
    loan_maturity_date: '03/10/2030',
    payment_frequency: 'Monthly',
    next_due_date: '12/10/2026',
    next_due_amount: '445.50',
    interest_rate: '7.99',
    daily_per_diem: '4.12',
    late_fee: '0.00',
    nsf_fee: '0.00',
    welcome_call_attempted: 'Completed',
    product_type: '12-Month Same-As-Cash',
    promo_term: '12 Months',
    promo_end_date: '03/10/2026',
    promo_payoff_amount: '0.00',
    min_payment_due: '445.50',
    equal_monthly_payment: '445.50',
    sac_cancelled_flag: 'No',
    autopay_status: 'Active',
    payment_method: 'ACH Checking',
    payment_method_last_4: '8834',
    loan_modification_type: 'None',
    loan_modification_date: 'N/A',
    case_id: 'CS-10293',
    case_status: 'Closed',
    case_category: 'Autopay Setup',
    ptp_status: 'None',
    ptp_amount: '0.00',
    ptp_date: 'N/A',
    promise_kept_date: 'N/A',
    promise_broken_date: 'N/A',
    last_transaction_date: '11/10/2026',
    last_transaction_amount: '445.50',
    last_transaction_status: 'Cleared',
    failure_reason: 'None',
    loans: [
      {
        loan_id: 'LN-558291',
        loan_status: 'Current',
        loan_amount: '22000.00',
        loan_funded_date: '03/10/2025',
        loan_maturity_date: '03/10/2030',
        payment_frequency: 'Monthly',
        next_due_date: '12/10/2026',
        next_due_amount: '445.50',
        interest_rate: '7.99',
        daily_per_diem: '4.12',
        late_fee: '0.00',
        nsf_fee: '0.00',
        product_type: '12-Month Same-As-Cash',
        autopay_status: 'Active'
      }
    ]
  },

  // 3. DELINQUENT - 2 LOANS
  '+919930445566': {
    customer_type: 'Delinquent',
    multiple_loan_flag: 'Yes',
    loan_count: 2,
    first_name: 'Marcus',
    last_name: 'Vance',
    CallerAni: '+919930445566',
    email_address: 'marcus.vance@example.com',
    address: '89 Pinehurst Ave',
    city: 'Houston',
    state: 'TX',
    postal_code: '77002',
    DOB: '1984-04-22',
    ssn: '1194',
    dnc_flag: 'No',
    sms_opt_out_status: 'Opted-In',
    merchant_name: 'Apex HVAC Systems',
    merchant_provider_name: 'Aqua Finance',
    merchant_store: 'Houston Central',
    // Primary Delinquent Loan (Populates top-level Scripter variables directly)
    loan_id: 'LN-774102',
    loan_status: 'Past Due',
    loan_amount: '18500.00',
    loan_funded_date: '06/15/2024',
    loan_maturity_date: '06/15/2029',
    payment_frequency: 'Monthly',
    next_due_date: '12/01/2026',
    tier: 'Tier 2 - Early Collections',
    dpd: '42',
    monthly_payment: '380.00',
    past_due_payment: '760.00',
    total_payment_due: '1215.00',
    payment_amount: '1215.00',
    interest_rate: '11.49',
    daily_per_diem: '5.35',
    late_fee: '50.00',
    nsf_fee: '25.00',
    welcome_call_attempted: 'Completed',
    product_type: 'Standard Installment',
    promo_term: 'N/A',
    promo_end_date: 'N/A',
    promo_payoff_amount: '0.00',
    min_payment_due: '1215.00',
    equal_monthly_payment: '380.00',
    sac_cancelled_flag: 'Yes',
    autopay_status: 'Suspended (NSF)',
    payment_method: 'Debit Card',
    payment_method_last_4: '5512',
    security_deposit_amount: '0.00',
    total_fees_due: '75.00',
    loan_modification_type: 'Forbearance Review',
    loan_modification_date: '10/20/2026',
    case_id: 'CS-88412',
    case_status: 'Open',
    case_category: 'Payment Arrangement',
    ptp_status: 'Broken',
    ptp_amount: '380.00',
    ptp_date: '11/15/2026',
    promise_kept_date: 'N/A',
    last_transaction_date: '11/15/2026',
    last_transaction_amount: '380.00',
    last_transaction_status: 'Failed',
    failure_reason_code: 'R01 - Insufficient Funds',
    // Full Loans Array (For multi-loan selector / per-loan ACW notes)
    loans: [
      {
        loan_id: 'LN-774102',
        loan_status: 'Past Due',
        tier: 'Tier 2 - Early Collections',
        dpd: '42',
        loan_amount: '18500.00',
        monthly_payment: '380.00',
        past_due_payment: '760.00',
        total_payment_due: '1215.00',
        late_fee: '50.00',
        nsf_fee: '25.00',
        total_fees_due: '75.00',
        autopay_status: 'Suspended (NSF)'
      },
      {
        loan_id: 'LN-774109',
        loan_status: 'Past Due',
        tier: 'Tier 1 - Reminder',
        dpd: '16',
        loan_amount: '6200.00',
        monthly_payment: '195.00',
        past_due_payment: '195.00',
        total_payment_due: '415.00',
        late_fee: '25.00',
        nsf_fee: '0.00',
        total_fees_due: '25.00',
        autopay_status: 'Manual'
      }
    ]
  },

  // 4. DELINQUENT - 1 LOAN
  '+919765432100': {
    customer_type: 'Delinquent',
    multiple_loan_flag: 'No',
    loan_count: 1,
    first_name: 'Elena',
    last_name: 'Rostova',
    CallerAni: '+919765432100',
    email_address: 'elena.rostova@example.com',
    address: '510 Westheimer Rd',
    city: 'San Antonio',
    state: 'TX',
    postal_code: '78205',
    DOB: '1990-01-30',
    ssn: '3308',
    dnc_flag: 'Yes',
    sms_opt_out_status: 'Opted-Out',
    merchant_name: 'ClearWater Pool & Spa',
    merchant_provider_name: 'Foundation Finance',
    merchant_store: 'San Antonio West',
    loan_id: 'LN-662019',
    loan_status: 'Past Due',
    loan_amount: '14000.00',
    loan_funded_date: '09/01/2024',
    loan_maturity_date: '09/01/2028',
    payment_frequency: 'Monthly',
    next_due_date: '12/05/2026',
    tier: 'Tier 3 - Late Collections',
    dpd: '68',
    monthly_payment: '320.00',
    past_due_payment: '640.00',
    total_payment_due: '1035.00',
    payment_amount: '1035.00',
    interest_rate: '12.99',
    daily_per_diem: '4.60',
    late_fee: '50.00',
    nsf_fee: '25.00',
    welcome_call_attempted: 'Completed',
    product_type: 'Standard Installment',
    promo_term: 'N/A',
    promo_end_date: 'N/A',
    promo_payoff_amount: '0.00',
    min_payment_due: '1035.00',
    equal_monthly_payment: '320.00',
    sac_cancelled_flag: 'Yes',
    autopay_status: 'Cancelled',
    payment_method: 'ACH Checking',
    payment_method_last_4: '4410',
    security_deposit_amount: '0.00',
    total_fees_due: '75.00',
    loan_modification_type: 'None',
    loan_modification_date: 'N/A',
    case_id: 'CS-91204',
    case_status: 'Open',
    case_category: 'Hardship Inquiry',
    ptp_status: 'Active',
    ptp_amount: '500.00',
    ptp_date: '12/02/2026',
    promise_kept_date: 'N/A',
    last_transaction_date: '10/05/2026',
    last_transaction_amount: '320.00',
    last_transaction_status: 'Cleared',
    failure_reason_code: 'None',
    loans: [
      {
        loan_id: 'LN-662019',
        loan_status: 'Past Due',
        tier: 'Tier 3 - Late Collections',
        dpd: '68',
        loan_amount: '14000.00',
        monthly_payment: '320.00',
        past_due_payment: '640.00',
        total_payment_due: '1035.00',
        late_fee: '50.00',
        nsf_fee: '25.00',
        total_fees_due: '75.00',
        autopay_status: 'Cancelled'
      }
    ]
  },

  // 5. APPLICANT (New Applicant V2.1)
  '+919123456789': {
    customer_type: 'Applicant',
    multiple_loan_flag: 'No',
    loan_count: 0,
    first_name: 'Rohan',
    last_name: 'Sharma',
    phone_number: '919123456789',
    CallerAni: '+919123456789',
    AniWithCountryCode: '+919123456789',
    email: 'rohan.sharma@example.com',
    address: '742 Evergreen Terrace',
    city: 'Austin',
    state: 'TX',
    postal_code: '78701',
    dob: '1991-06-15',
    ssn: '4821',
    merchant_name: 'SunPower Solar Solutions',
    provider_name: 'GreenSky Finance',
    store_name: 'Austin North Branch',
    application_id: 'APP-904821',
    application_status: 'Pending Verification',
    requested_amount: '15000.00',
    amount_financed: '14500.00',
    application_deadline: '12/15/2026',
    autopay_status: 'Enrolled',
    loans: []
  }
};

// Normalize phone number input (+918208443448, 918208443448, or 8208443448)
function normalizeANI(rawAni) {
  if (!rawAni) return null;
  const digits = rawAni.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return rawAni.trim();
}

// POST Endpoint for Genesys Cloud Data Action
app.post('/api/genesys/screenpop', (req, res) => {
  const ani = normalizeANI(req.body.ani || req.body.CallerAni);

  if (!ani) {
    return res.status(400).json({ error: 'ANI is required' });
  }

  const record = genesysRecords[ani];

  if (!record) {
    return res.status(404).json({
      customer_type: 'Unknown',
      CallerAni: ani,
      message: 'No matching record found'
    });
  }

  res.json(record);
});

// GET Endpoint for quick browser / Postman testing
app.get('/api/genesys/screenpop/:ani', (req, res) => {
  const ani = normalizeANI(req.params.ani);
  const record = genesysRecords[ani];

  if (!record) {
    return res.status(404).json({ customer_type: 'Unknown', CallerAni: ani });
  }

  res.json(record);
});

app.listen(PORT, () => {
  console.log(`Genesys ScreenPop Mock API running at http://localhost:${PORT}`);
});



// Health check route for Render
app.get('/', (req, res) => {
  res.json({ status: 'OK', service: 'ClarityPay Genesys ScreenPop Mock API' });
});
