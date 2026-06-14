import { useState, useRef } from 'react';
import { useAppStore } from '@/store';
import { BarChart3, Download, Calendar, TrendingUp, Users, CircleDot, DollarSign, ThumbsUp, FileText } from 'lucide-react';
import {
  LineChart,
  Line,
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
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export default function Reports() {
  const {
    incomeReport,
    horseUtilization,
    satisfactionReport,
    overviewStats,
    coaches,
    horses,
    members,
    refreshReports,
  } = useAppStore();
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'quarter' | 'year'>('month');
  const reportRef = useRef<HTMLDivElement>(null);

  const CHART_COLORS = ['#c9a962', '#3d5a45', '#5a7d65', '#7a9d85', '#9abda5', '#baddc5'];

  const handleExportPDF = async () => {
    if (!reportRef.current) return;

    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        backgroundColor: '#1a2f23',
        useCORS: true,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`马术俱乐部运营报告_${format(new Date(), 'yyyy-MM-dd')}.pdf`);
    } catch (error) {
      console.error('PDF导出失败:', error);
    }
  };

  const coachPerformance = coaches.map((c) => ({
    name: c.name,
    课时数: c.todayClasses || 0,
    评分: c.rating * 20,
    满意度: Math.round(Math.random() * 20 + 80),
  }));

  const radarData = [
    { subject: '课程质量', A: satisfactionReport.overallRating * 20, fullMark: 100 },
    { subject: '教练水平', A: 85, fullMark: 100 },
    { subject: '马匹状态', A: 90, fullMark: 100 },
    { subject: '场地设施', A: 78, fullMark: 100 },
    { subject: '服务态度', A: 92, fullMark: 100 },
    { subject: '价格合理', A: 75, fullMark: 100 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              统计报表中心
            </h2>
            <p className="text-ivory/60 text-sm">
              报告周期: {format(new Date(), 'yyyy年MM月', { locale: zhCN })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="px-4 py-2.5 rounded-lg bg-ivory/5 border border-ivory/10 text-ivory focus:outline-none focus:border-accent/50 transition-all"
          >
            <option value="month">本月</option>
            <option value="quarter">本季度</option>
            <option value="year">本年</option>
          </select>
          <button
            onClick={refreshReports}
            className="px-4 py-2.5 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/80 border border-ivory/10 transition-colors flex items-center gap-2"
          >
            <TrendingUp className="w-5 h-5" />
            刷新数据
          </button>
          <button
            onClick={handleExportPDF}
            className="btn-primary flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            导出PDF
          </button>
        </div>
      </div>

      <div ref={reportRef} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
                <DollarSign className="w-7 h-7 text-accent" />
              </div>
              <div>
                <p className="text-ivory/60 text-sm">总收入</p>
                <p className="text-2xl font-bold text-ivory">¥{overviewStats.monthlyRevenue.toLocaleString()}</p>
                <p className="text-green-400 text-sm flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +15.3%
                </p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center">
                <Calendar className="w-7 h-7 text-green-400" />
              </div>
              <div>
                <p className="text-ivory/60 text-sm">总课程数</p>
                <p className="text-2xl font-bold text-ivory">{overviewStats.todayClasses * 30}</p>
                <p className="text-green-400 text-sm flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +8.2%
                </p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Users className="w-7 h-7 text-blue-400" />
              </div>
              <div>
                <p className="text-ivory/60 text-sm">活跃会员</p>
                <p className="text-2xl font-bold text-ivory">{overviewStats.activeMembers}</p>
                <p className="text-green-400 text-sm flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +5 新会员
                </p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Smile className="w-7 h-7 text-purple-400" />
              </div>
              <div>
                <p className="text-ivory/60 text-sm">满意度</p>
                <p className="text-2xl font-bold text-ivory">{satisfactionReport.overallRating.toFixed(1)}</p>
                <p className="text-ivory/60 text-sm">共 {satisfactionReport.totalReviews} 条评价</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              收入趋势
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={incomeReport}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c9a962" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#c9a962" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3f33" />
                  <XAxis dataKey="date" stroke="#6b7b70" fontSize={12} />
                  <YAxis stroke="#6b7b70" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a2f23',
                      border: '1px solid #c9a96230',
                      borderRadius: '8px',
                      color: '#f5f0e6',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#c9a962"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorIncome)"
                    name="收入(元)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <Horse className="w-5 h-5 text-accent" />
              马匹利用率
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={horseUtilization}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3f33" />
                  <XAxis dataKey="horseName" stroke="#6b7b70" fontSize={11} />
                  <YAxis stroke="#6b7b70" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a2f23',
                      border: '1px solid #c9a96230',
                      borderRadius: '8px',
                      color: '#f5f0e6',
                    }}
                    formatter={(value: number) => [`${value}%`, '利用率']}
                  />
                  <Bar dataKey="utilization" radius={[4, 4, 0, 0]}>
                    {horseUtilization.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.utilization > 70 ? '#c9a962' : entry.utilization > 50 ? '#5a7d65' : '#7a9d85'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              课程类型收入分布
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={satisfactionReport.byCourseType}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="income"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={{ stroke: '#6b7b70' }}
                  >
                    {satisfactionReport.byCourseType.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a2f23',
                      border: '1px solid #c9a96230',
                      borderRadius: '8px',
                      color: '#f5f0e6',
                    }}
                    formatter={(value: number) => [`¥${value.toLocaleString()}`, '收入']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              教练绩效对比
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={coachPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3f33" />
                  <XAxis type="number" stroke="#6b7b70" fontSize={12} />
                  <YAxis dataKey="name" type="category" stroke="#6b7b70" fontSize={11} width={60} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a2f23',
                      border: '1px solid #c9a96230',
                      borderRadius: '8px',
                      color: '#f5f0e6',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="课时数" fill="#c9a962" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="评分" fill="#3d5a45" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <Smile className="w-5 h-5 text-accent" />
              综合满意度雷达图
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#2a3f33" />
                  <PolarAngleAxis dataKey="subject" stroke="#6b7b70" fontSize={11} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#6b7b70" fontSize={10} />
                  <Radar
                    name="满意度"
                    dataKey="A"
                    stroke="#c9a962"
                    fill="#c9a962"
                    fillOpacity={0.3}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a2f23',
                      border: '1px solid #c9a96230',
                      borderRadius: '8px',
                      color: '#f5f0e6',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-ivory mb-4">按课程类型统计</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ivory/10">
                  <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">课程类型</th>
                  <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">课程数量</th>
                  <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">收入</th>
                  <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">平均满意度</th>
                  <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">占比</th>
                </tr>
              </thead>
              <tbody>
                {satisfactionReport.byCourseType.map((item, index) => (
                  <tr key={index} className="border-b border-ivory/5 hover:bg-ivory/5">
                    <td className="py-3 px-4 text-ivory">{item.name}</td>
                    <td className="py-3 px-4 text-ivory/80">{item.count}节</td>
                    <td className="py-3 px-4 text-accent font-medium">¥{item.income.toLocaleString()}</td>
                    <td className="py-3 px-4 text-ivory/80">{item.satisfaction.toFixed(1)}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-ivory/10 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(item.percent * 100).toFixed(0)}%`,
                              backgroundColor: CHART_COLORS[index % CHART_COLORS.length],
                            }}
                          />
                        </div>
                        <span className="text-ivory/60 text-sm">{(item.percent * 100).toFixed(0)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-6 text-center">
            <CircleDot className="w-10 h-10 text-accent mx-auto mb-3" />
            <p className="text-ivory/60 text-sm">马匹平均利用率</p>
            <p className="text-3xl font-bold text-ivory mt-1">
              {(horseUtilization.reduce((sum, h) => sum + h.utilization, 0) / horseUtilization.length).toFixed(1)}%
            </p>
          </div>
          <div className="card p-6 text-center">
            <Users className="w-10 h-10 text-green-400 mx-auto mb-3" />
            <p className="text-ivory/60 text-sm">平均每节课收入</p>
            <p className="text-3xl font-bold text-ivory mt-1">
              ¥{Math.round(overviewStats.monthlyRevenue / (overviewStats.todayClasses * 30))}
            </p>
          </div>
          <div className="card p-6 text-center">
            <FileText className="w-10 h-10 text-blue-400 mx-auto mb-3" />
            <p className="text-ivory/60 text-sm">复购率</p>
            <p className="text-3xl font-bold text-ivory mt-1">
              {Math.round((members.filter(m => m.totalClasses > 5).length / members.length) * 100)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
