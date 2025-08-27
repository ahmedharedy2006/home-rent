import  { useEffect } from "react";

interface Employee {
  UserName: string;
  JobTitle: string;
  RankName: string;
  CenterName: string;
  todayservices: number;
  TotalSessions: number;
  TotalHours: number;
}

const EmployeeReport = () => {

  // Dummy employees (replace with API later)
  const employees: Employee[] = [
    {
      UserName: "أحمد",
      JobTitle: "موظف",
      RankName: "رتبة 1",
      CenterName: "المركز 1",
      todayservices: 5,
      TotalSessions: 10,
      TotalHours: 4.5,
    },
    {
      UserName: "محمد",
      JobTitle: "مشرف",
      RankName: "رتبة 2",
      CenterName: "المركز 2",
      todayservices: 3,
      TotalSessions: 8,
      TotalHours: 6.2,
    },
  ];

  const formatTime = (hours: number): string => {
    const totalMinutes = Math.round(hours * 60);
    const h = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
    const m = String(totalMinutes % 60).padStart(2, "0");
    return `${h}:${m}`;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      window.print(); // auto print
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
    <div className="print-header">
      <table>
        <tr>
          <td width="33%" style={{ paddingLeft: "50px!important" }}>
            <strong>دولة الإمارات العربية المتحدة</strong><br />
            عنوان ثاني <br />
            عنوان ثالث
          </td>
          <td width="33%" style={{ textAlign: "center" }}>
            <img src="https://placehold.co/150x150" className="logo" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </td>
                <td width="33%">
                    <strong>United Arab Emirates</strong><br />
                    Second Title <br />
                    Third Title
                </td>
            </tr>
        </table>
    </div>

    <div className="container">
        <div className="header">
            <h2 className="text-danger">عنوان التقرير</h2>
            <p className="text-muted">تاريخ التقرير: <span id="reportDate"></span></p>
        </div>

        <table id="employeeTable">
            <thead>
                <tr>
                    <th style={{ width: "15%" }}>اسم المستخدم</th>
                    <th style={{ width: "12%" }}>الوظيفة</th>
                    <th style={{ width: "10%" }}>الرتبة</th>
                    <th style={{ width: "15%" }}>المركز التابع له</th>
                    <th style={{ width: "10%" }}>خدمات اليوم</th>
                    <th style={{ width: "12%" }}>إجمالي الخدمات</th>
                    <th style={{ width: "12%" }}>إجمالي الساعات</th>
                    <th style={{ width: "10%" }}>متوسط الوقت</th>
                </tr>
            </thead>
          <tbody>
            {employees.map((emp, i) => {
              const avgTime =
                emp.TotalSessions > 0 ? emp.TotalHours / emp.TotalSessions : 0;
              return (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : ""}>
                  <td className="p-2 border">{emp.UserName}</td>
                  <td className="p-2 border">{emp.JobTitle}</td>
                  <td className="p-2 border">{emp.RankName}</td>
                  <td className="p-2 border">{emp.CenterName}</td>
                  <td className="p-2 border text-center">{emp.todayservices}</td>
                  <td className="p-2 border text-center">{emp.TotalSessions}</td>
                  <td className="p-2 border text-center">
                    {formatTime(emp.TotalHours)}
                  </td>
                  <td className="p-2 border text-center">{formatTime(avgTime)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Footer */}
        <div className="text-center text-xs mt-6 pt-4 border-t">
          Printed by: Username | {new Date().toLocaleString("ar-EG")}
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #fff;
            margin: 0;
            padding: 0;
            width: 100%;
        }

        /* Screen Styles */
        @media screen {
            body {
                padding: 20px;
                overflow-x: auto;
            }

            .container {
                width: 100%;
                max-width: 100%;
                margin: 0 auto;
                padding: 0;
            }

            table {
                font-size: 12px;
                margin-left: 0;
                margin-right: 0;
            }
        }

        /* Ensure print-header and table align */
        .print-header,
        #employeeTable {
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 auto;
            table-layout: fixed;
        }

        @media screen {
            #employeeTable {
                display: table; /* Match header width */
                overflow-x: auto;
            }
        }

        /* Loading Overlay Styles */
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(255, 255, 255, 0.9);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }

        .spinner-border {
            width: 4rem;
            height: 4rem;
            color: #931c11;
        }

        .loading-text {
            margin-top: 1rem;
            font-size: 1.2rem;
            color: #333;
            font-weight: bold;
        }

        /* Header Styles */
        .print-header {
            margin-bottom: 15px;
            border-bottom: 2px solid #333;
            padding-bottom: 10px;
        }

        .print-header table {
            border: none !important;
            width: 100%;
        }

        .print-header td {
            border: none !important;
            padding: 0 !important;
            vertical-align: middle;
        }

        .logo {
            max-width: 80px;
            height: auto;
        }

        .header {
            text-align: center;
            margin-bottom: 15px;
            width: 100%;
        }

        .header h2 {
            font-size: 18px;
            margin-bottom: 5px;
        }

        /* Table Header Styles */
        thead tr {
            background-color: #6c757d !important;
            color: white !important;
        }

        thead th {
            background-color: #6c757d !important;
            color: white !important;
            border-color: #495057 !important;
        }

        /* Table Styles */
        table {
            border-collapse: collapse;
            margin-top: 15px;
            font-size: 10px;
            box-shadow: 0 0 5px rgba(0,0,0,0.1);
        }

        th {
            font-weight: bold;
            position: sticky;
            top: 0;
            font-size: 10px;
            border: 1px solid #ddd;
            padding: 6px;
            text-align: center;
            line-height: 1.3;
        }

        td {
            border: 1px solid #ddd;
            padding: 6px;
            text-align: center;
            line-height: 1.3;
        }

        tr:nth-child(even) {
            background-color: #f9f9f9;
        }

        /* Footer Styles */
        .footer {
            margin-top: 15px;
            text-align: center;
            font-size: 10px;
            border-top: 1px solid #333;
            padding-top: 8px;
            width: 100%;
        }

        /* Print Styles */
        @media print {
            @page {
                size: A4 landscape;
                margin: 5mm 10mm;
            }

            body {
                padding: 0 5mm !important;
                margin: 0 !important;
                background-color: white;
                font-size: 9pt;
                width: 100%;
            }

            .container {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 auto !important;
                padding: 0 !important;
            }

            .no-print {
                display: none !important;
            }

            .loading-overlay {
                display: none !important;
            }

            table {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 auto !important;
                padding: 0 !important;
                font-size: 8pt;
                table-layout: fixed;
            }

            thead tr {
                background-color: #6c757d !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
                color: white !important;
            }

            thead th {
                background-color: #6c757d !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
                color: white !important;
                border-color: #495057 !important;
                padding: 4px !important;
                font-size: 7.5pt;
            }

            td {
                padding: 4px !important;
                font-size: 7.5pt;
                word-wrap: break-word;
            }

            .print-header {
                margin-bottom: 5mm !important;
                padding-bottom: 2mm !important;
            }

            .logo {
                max-width: 70px !important;
            }

            .header h2 {
                font-size: 12pt !important;
                margin-bottom: 2mm !important;
            }

            .footer {
                margin-top: 5mm !important;
                font-size: 8pt !important;
            }
        }

        /* Page Break Control */
        @media print {
            tr {
                page-break-inside: avoid;
            }

            thead {
                display: table-header-group;
            }

            tfoot {
                display: table-footer-group;
            }
        }
      `}</style>
        </>
  );
};

export default EmployeeReport;
