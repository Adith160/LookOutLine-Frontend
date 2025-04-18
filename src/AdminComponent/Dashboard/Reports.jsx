import React, { useState } from 'react'
import { 
  RiFileChartLine, 
  RiDownload2Line, 
  RiFilter2Line, 
  RiRefreshLine,
  RiArrowDownSLine,
  RiArrowUpSLine
} from 'react-icons/ri'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'
import { format } from 'date-fns'

// Sample data for yearly reports
const yearlyData = [
  { year: 2020, revenue: 120000, expenses: 80000, profit: 40000 },
  { year: 2021, revenue: 150000, expenses: 95000, profit: 55000 },
  { year: 2022, revenue: 180000, expenses: 110000, profit: 70000 },
  { year: 2023, revenue: 210000, expenses: 130000, profit: 80000 },
  { year: 2024, revenue: 250000, expenses: 145000, profit: 105000 },
]

// Monthly data for the selected year
const getMonthlyData = (year) => {
  const baseValue = yearlyData.find(d => d.year === year)?.revenue || 100000;
  return [
    { month: 'Jan', revenue: baseValue * 0.07, expenses: baseValue * 0.04, profit: baseValue * 0.03 },
    { month: 'Feb', revenue: baseValue * 0.08, expenses: baseValue * 0.05, profit: baseValue * 0.03 },
    { month: 'Mar', revenue: baseValue * 0.09, expenses: baseValue * 0.06, profit: baseValue * 0.03 },
    { month: 'Apr', revenue: baseValue * 0.08, expenses: baseValue * 0.05, profit: baseValue * 0.03 },
    { month: 'May', revenue: baseValue * 0.10, expenses: baseValue * 0.06, profit: baseValue * 0.04 },
    { month: 'Jun', revenue: baseValue * 0.09, expenses: baseValue * 0.05, profit: baseValue * 0.04 },
    { month: 'Jul', revenue: baseValue * 0.08, expenses: baseValue * 0.05, profit: baseValue * 0.03 },
    { month: 'Aug', revenue: baseValue * 0.07, expenses: baseValue * 0.04, profit: baseValue * 0.03 },
    { month: 'Sep', revenue: baseValue * 0.08, expenses: baseValue * 0.05, profit: baseValue * 0.03 },
    { month: 'Oct', revenue: baseValue * 0.09, expenses: baseValue * 0.05, profit: baseValue * 0.04 },
    { month: 'Nov', revenue: baseValue * 0.08, expenses: baseValue * 0.05, profit: baseValue * 0.03 },
    { month: 'Dec', revenue: baseValue * 0.09, expenses: baseValue * 0.05, profit: baseValue * 0.04 },
  ]
}

// Category breakdown data
const categoryData = [
  { name: 'Product A', value: 35 },
  { name: 'Product B', value: 25 },
  { name: 'Product C', value: 20 },
  { name: 'Product D', value: 15 },
  { name: 'Others', value: 5 },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

// Regional sales data
const regionalData = [
  { name: 'North', value: 30 },
  { name: 'South', value: 25 },
  { name: 'East', value: 20 },
  { name: 'West', value: 25 },
]

// Growth trend data
const growthData = [
  { year: 2020, growth: 15 },
  { year: 2021, growth: 22 },
  { year: 2022, growth: 18 },
  { year: 2023, growth: 25 },
  { year: 2024, growth: 30 },
]

// Report list data
const reportsList = [
  { id: 1, name: 'Annual Financial Report 2024', date: '2024-06-15', type: 'Financial', size: '2.4 MB' },
  { id: 2, name: 'Q2 Sales Analysis', date: '2024-05-10', type: 'Sales', size: '1.8 MB' },
  { id: 3, name: 'Marketing Campaign Results', date: '2024-04-22', type: 'Marketing', size: '3.2 MB' },
  { id: 4, name: 'Customer Satisfaction Survey', date: '2024-03-15', type: 'Customer', size: '1.5 MB' },
  { id: 5, name: 'Product Performance Analysis', date: '2024-02-28', type: 'Product', size: '2.1 MB' },
  { id: 6, name: 'Regional Sales Breakdown', date: '2024-01-20', type: 'Sales', size: '1.9 MB' },
  { id: 7, name: 'Annual Financial Report 2023', date: '2023-12-15', type: 'Financial', size: '2.3 MB' },
  { id: 8, name: 'Employee Performance Review', date: '2023-11-05', type: 'HR', size: '1.7 MB' },
]

const Reports = () => {
  const [selectedYear, setSelectedYear] = useState(2024)
  const [reportView, setReportView] = useState('yearly') // yearly, monthly, category
  const [sortField, setSortField] = useState('date')
  const [sortDirection, setSortDirection] = useState('desc')
  const [filterType, setFilterType] = useState('All')
  
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }
  
  const filteredReports = reportsList
    .filter(report => filterType === 'All' || report.type === filterType)
    .sort((a, b) => {
      if (sortField === 'date') {
        return sortDirection === 'asc' 
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date)
      } else if (sortField === 'name') {
        return sortDirection === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      } else if (sortField === 'type') {
        return sortDirection === 'asc'
          ? a.type.localeCompare(b.type)
          : b.type.localeCompare(a.type)
      }
      return 0
    })

  const monthlyData = getMonthlyData(selectedYear)
  
  const renderSortIcon = (field) => {
    if (sortField !== field) return null
    return sortDirection === 'asc' ? <RiArrowUpSLine /> : <RiArrowDownSLine />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Reports</h1>
          <p className="text-secondary-500">View and analyze your business reports</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-secondary flex items-center gap-1">
            <RiFilter2Line /> Filter
          </button>
          <button className="btn btn-secondary flex items-center gap-1">
            <RiRefreshLine /> Refresh
          </button>
          <button className="btn btn-primary flex items-center gap-1">
            <RiDownload2Line /> Export
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <h2 className="text-xl font-semibold text-secondary-900">Financial Overview</h2>
          <div className="flex flex-wrap gap-3">
            <div>
              <select 
                className="px-3 py-2 border border-secondary-300 rounded-md text-secondary-700"
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              >
                {yearlyData.map(data => (
                  <option key={data.year} value={data.year}>
                    {data.year}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex rounded-md overflow-hidden border border-secondary-300">
              <button 
                className={`px-3 py-2 text-sm ${reportView === 'yearly' ? 'bg-primary-600 text-white' : 'bg-white text-secondary-700'}`}
                onClick={() => setReportView('yearly')}
              >
                Yearly
              </button>
              <button 
                className={`px-3 py-2 text-sm ${reportView === 'monthly' ? 'bg-primary-600 text-white' : 'bg-white text-secondary-700'}`}
                onClick={() => setReportView('monthly')}
              >
                Monthly
              </button>
              <button 
                className={`px-3 py-2 text-sm ${reportView === 'category' ? 'bg-primary-600 text-white' : 'bg-white text-secondary-700'}`}
                onClick={() => setReportView('category')}
              >
                Category
              </button>
            </div>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {reportView === 'yearly' ? (
              <BarChart
                data={yearlyData}
                margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Bar dataKey="revenue" name="Revenue" fill="#0ea5e9" />
                <Bar dataKey="expenses" name="Expenses" fill="#f97316" />
                <Bar dataKey="profit" name="Profit" fill="#22c55e" />
              </BarChart>
            ) : reportView === 'monthly' ? (
              <LineChart
                data={monthlyData}
                margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#0ea5e9" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#f97316" />
                <Line type="monotone" dataKey="profit" name="Profit" stroke="#22c55e" />
              </LineChart>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                <div>
                  <h3 className="text-center text-secondary-700 mb-4">Sales by Product Category</h3>
                  <ResponsiveContainer width="100%" height="80%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <h3 className="text-center text-secondary-700 mb-4">Sales by Region</h3>
                  <ResponsiveContainer width="100%" height="80%">
                    <PieChart>
                      <Pie
                        data={regionalData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {regionalData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">Growth Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={growthData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => `${value}%`} />
                <Area type="monotone" dataKey="growth" name="Growth Rate" stroke="#8884d8" fill="#8884d8" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">Key Performance Indicators</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary-50 p-4 rounded-lg">
              <p className="text-secondary-500 text-sm">Revenue Growth</p>
              <p className="text-2xl font-bold text-secondary-900">+18.5%</p>
              <p className="text-xs text-green-500">+2.3% from last year</p>
            </div>
            <div className="bg-secondary-50 p-4 rounded-lg">
              <p className="text-secondary-500 text-sm">Profit Margin</p>
              <p className="text-2xl font-bold text-secondary-900">42%</p>
              <p className="text-xs text-green-500">+5% from last year</p>
            </div>
            <div className="bg-secondary-50 p-4 rounded-lg">
              <p className="text-secondary-500 text-sm">Customer Retention</p>
              <p className="text-2xl font-bold text-secondary-900">78.3%</p>
              <p className="text-xs text-red-500">-1.2% from last year</p>
            </div>
            <div className="bg-secondary-50 p-4 rounded-lg">
              <p className="text-secondary-500 text-sm">Avg. Order Value</p>
              <p className="text-2xl font-bold text-secondary-900">$156</p>
              <p className="text-xs text-green-500">+$12 from last year</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <h2 className="text-xl font-semibold text-secondary-900">Available Reports</h2>
          <div className="flex flex-wrap gap-3">
            <select 
              className="px-3 py-2 border border-secondary-300 rounded-md text-secondary-700"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Financial">Financial</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
              <option value="Customer">Customer</option>
              <option value="Product">Product</option>
              <option value="HR">HR</option>
            </select>
            <button className="btn btn-secondary flex items-center gap-1">
              <RiFileChartLine /> Generate Report
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200">
            <thead className="bg-secondary-50">
              <tr>
                <th scope="col" className="table-header cursor-pointer" onClick={() => handleSort('name')}>
                  <div className="flex items-center">
                    Report Name {renderSortIcon('name')}
                  </div>
                </th>
                <th scope="col" className="table-header cursor-pointer" onClick={() => handleSort('date')}>
                  <div className="flex items-center">
                    Date {renderSortIcon('date')}
                  </div>
                </th>
                <th scope="col" className="table-header cursor-pointer" onClick={() => handleSort('type')}>
                  <div className="flex items-center">
                    Type {renderSortIcon('type')}
                  </div>
                </th>
                <th scope="col" className="table-header">Size</th>
                <th scope="col" className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-secondary-200">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-secondary-50">
                  <td className="table-cell font-medium text-secondary-900">{report.name}</td>
                  <td className="table-cell">{format(new Date(report.date), 'MMM dd, yyyy')}</td>
                  <td className="table-cell">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      report.type === 'Financial' ? 'bg-blue-100 text-blue-800' : 
                      report.type === 'Sales' ? 'bg-green-100 text-green-800' : 
                      report.type === 'Marketing' ? 'bg-purple-100 text-purple-800' : 
                      report.type === 'Customer' ? 'bg-yellow-100 text-yellow-800' : 
                      report.type === 'Product' ? 'bg-red-100 text-red-800' : 
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {report.type}
                    </span>
                  </td>
                  <td className="table-cell">{report.size}</td>
                  <td className="table-cell">
                    <div className="flex space-x-2">
                      <button className="text-primary-600 hover:text-primary-800">
                        <RiDownload2Line className="text-lg" />
                      </button>
                      <button className="text-secondary-600 hover:text-secondary-800">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path d="M2 10a2 2 0 012-2h12a2 2 0 012 2 2 2 0 01-2 2H4a2 2 0 01-2-2z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-secondary-500">
            Showing {filteredReports.length} of {reportsList.length} reports
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-1 border border-secondary-300 rounded-md text-secondary-700 hover:bg-secondary-50">
              Previous
            </button>
            <button className="px-3 py-1 bg-primary-600 text-white rounded-md hover:bg-primary-700">
              1
            </button>
            <button className="px-3 py-1 border border-secondary-300 rounded-md text-secondary-700 hover:bg-secondary-50">
              2
            </button>
            <button className="px-3 py-1 border border-secondary-300 rounded-md text-secondary-700 hover:bg-secondary-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports