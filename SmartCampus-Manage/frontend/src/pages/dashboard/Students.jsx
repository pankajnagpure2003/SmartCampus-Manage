import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import "./StudentAttendance.css";

export default function Students() {

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Course", accessor: "course" },
    {
      header: "Action",
      render: (row) => (
        <button onClick={() => alert(row.name)}>View</button>
      )
    }
  ];

  const data = [
    { name: "Pankaj", email: "pankaj@mail.com", course: "BCA" },
    { name: "Rahul", email: "rahul@mail.com", course: "BBA" }
  ];

  return (
    <DashboardLayout>
      <h2>Students List</h2>
      <Table columns={columns} data={data} />
    </DashboardLayout>
  );
}