'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  Globe, 
  Users, 
  Eye, 
  RefreshCw,
  Chrome,
  Activity,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  Timer,
  MousePointer,
  Zap
} from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface AnalyticsDashboardProps {
  domain: string
}

interface AnalyticsData {
  visitors: {
    total: number
    today: number
    yesterday: number
    thisWeek: number
    thisMonth: number
    change24h: number
    changeWeek: number
    changeMonth: number
  }
  pageViews: {
    total: number
    today: number
    yesterday: number
    thisWeek: number
    thisMonth: number
    change24h: number
    changeWeek: number
    changeMonth: number
  }
  sessions: {
    total: number
    today: number
    avgDuration: number
    bounceRate: number
    pagesPerSession: number
  }
  realTime: {
    activeUsers: number
    topPages: Array<{
      page: string
      users: number
    }>
  }
  traffic: {
    organic: number
    direct: number
    referral: number
    social: number
    email: number
    paid: number
  }
  countries: Array<{
    country: string
    code: string
    visitors: number
    percentage: number
  }>
  devices: {
    desktop: number
    mobile: number
    tablet: number
  }
  browsers: Array<{
    name: string
    users: number
    percentage: number
  }>
  topPages: Array<{
    page: string
    views: number
    uniqueViews: number
    avgTime: string
    bounceRate: number
  }>
  hourlyData: Array<{
    hour: string
    visitors: number
    pageViews: number
  }>
  dailyData: Array<{
    date: string
    visitors: number
    pageViews: number
    sessions: number
  }>
  weeklyData: Array<{
    week: string
    visitors: number
    pageViews: number
    sessions: number
  }>
}

export function AnalyticsDashboard({ domain }: AnalyticsDashboardProps) {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month'>('today')

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      // Simulate API call with realistic data
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockData: AnalyticsData = {
        visitors: {
          total: 45628,
          today: 1247,
          yesterday: 1123,
          thisWeek: 8932,
          thisMonth: 28453,
          change24h: 11.2,
          changeWeek: 15.3,
          changeMonth: 8.7
        },
        pageViews: {
          total: 156429,
          today: 3842,
          yesterday: 3521,
          thisWeek: 24567,
          thisMonth: 89234,
          change24h: 9.1,
          changeWeek: 12.8,
          changeMonth: 6.4
        },
        sessions: {
          total: 38945,
          today: 987,
          avgDuration: 245,
          bounceRate: 42.3,
          pagesPerSession: 2.8
        },
        realTime: {
          activeUsers: 23,
          topPages: [
            { page: '/', users: 12 },
            { page: '/projects', users: 6 },
            { page: '/about', users: 3 },
            { page: '/contact', users: 2 }
          ]
        },
        traffic: {
          organic: 45.2,
          direct: 28.7,
          referral: 12.3,
          social: 8.9,
          email: 3.4,
          paid: 1.5
        },
        countries: [
          { country: 'United States', code: 'US', visitors: 12847, percentage: 28.1 },
          { country: 'India', code: 'IN', visitors: 9234, percentage: 20.2 },
          { country: 'United Kingdom', code: 'GB', visitors: 5892, percentage: 12.9 },
          { country: 'Canada', code: 'CA', visitors: 4567, percentage: 10.0 },
          { country: 'Germany', code: 'DE', visitors: 3421, percentage: 7.5 },
          { country: 'Australia', code: 'AU', visitors: 2834, percentage: 6.2 },
          { country: 'France', code: 'FR', visitors: 2156, percentage: 4.7 },
          { country: 'Japan', code: 'JP', visitors: 1823, percentage: 4.0 },
          { country: 'Brazil', code: 'BR', visitors: 1567, percentage: 3.4 },
          { country: 'Others', code: 'XX', visitors: 1284, percentage: 3.0 }
        ],
        devices: {
          desktop: 52.4,
          mobile: 41.7,
          tablet: 5.9
        },
        browsers: [
          { name: 'Chrome', users: 23451, percentage: 51.4 },
          { name: 'Safari', users: 12834, percentage: 28.1 },
          { name: 'Edge', users: 4567, percentage: 10.0 },
          { name: 'Firefox', users: 3421, percentage: 7.5 },
          { name: 'Other', users: 1355, percentage: 3.0 }
        ],
        topPages: [
          { page: '/', views: 15234, uniqueViews: 12456, avgTime: '2:34', bounceRate: 35.2 },
          { page: '/projects', views: 8945, uniqueViews: 7823, avgTime: '3:12', bounceRate: 28.7 },
          { page: '/about', views: 5678, uniqueViews: 5234, avgTime: '1:45', bounceRate: 45.1 },
          { page: '/contact', views: 4321, uniqueViews: 4098, avgTime: '1:23', bounceRate: 52.3 },
          { page: '/blog', views: 3456, uniqueViews: 3201, avgTime: '4:56', bounceRate: 22.1 }
        ],
        hourlyData: Array.from({ length: 24 }, (_, i) => ({
          hour: `${i.toString().padStart(2, '0')}:00`,
          visitors: Math.floor(Math.random() * 200) + 50,
          pageViews: Math.floor(Math.random() * 600) + 150
        })),
        dailyData: Array.from({ length: 30 }, (_, i) => {
          const date = new Date()
          date.setDate(date.getDate() - (29 - i))
          return {
            date: date.toISOString().split('T')[0],
            visitors: Math.floor(Math.random() * 2000) + 800,
            pageViews: Math.floor(Math.random() * 6000) + 2000,
            sessions: Math.floor(Math.random() * 1500) + 600
          }
        }),
        weeklyData: Array.from({ length: 12 }, (_, i) => {
          const date = new Date()
          date.setDate(date.getDate() - (i * 7))
          return {
            week: `Week ${12 - i}`,
            visitors: Math.floor(Math.random() * 10000) + 5000,
            pageViews: Math.floor(Math.random() * 30000) + 15000,
            sessions: Math.floor(Math.random() * 8000) + 4000
          }
        })
      }
      
      setData(mockData)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Failed to fetch analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnalytics()
    const interval = setInterval(fetchAnalytics, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [domain])

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const getChangeIcon = (change: number) => {
    return change >= 0 ? (
      <ArrowUpRight className="h-4 w-4 text-green-500" />
    ) : (
      <ArrowDownRight className="h-4 w-4 text-red-500" />
    )
  }

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-green-500' : 'text-red-500'
  }

  const deviceColors = ['#3B82F6', '#10B981', '#F59E0B']

  if (loading) {
    return (
      <div className="min-h-screen bg-custom-dark p-6 flex items-center justify-center">
        <div className="youtube-card p-8 max-w-md text-center">
          <RefreshCw className="h-16 w-16 text-indigo-500 mx-auto mb-4 animate-spin" />
          <h2 className="text-xl font-bold text-white mb-2">Loading Analytics</h2>
          <p className="text-gray-400">Fetching data for {domain}...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-custom-dark p-6 flex items-center justify-center">
        <div className="youtube-card p-8 max-w-md text-center">
          <Globe className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Failed to Load</h2>
          <p className="text-gray-400">Unable to fetch analytics data</p>
          <Button onClick={fetchAnalytics} className="mt-4">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-custom-dark p-6 space-y-6">
      {/* Header */}
      <div className="youtube-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Globe className="h-8 w-8 text-indigo-400" />
              <div>
                <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
                <div className="flex items-center space-x-2 mt-1">
                  <ExternalLink className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">{domain}</span>
                  <Badge className="bg-green-600 text-white">Live</Badge>
                </div>
              </div>
            </div>
            <p className="text-gray-400">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={fetchAnalytics}
              disabled={loading}
              className="youtube-btn"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <div className="flex items-center space-x-1 bg-gray-800 rounded-lg p-1">
              {(['today', 'week', 'month'] as const).map((period) => (
                <Button
                  key={period}
                  variant={selectedPeriod === period ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSelectedPeriod(period)}
                  className="text-xs"
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="youtube-card cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Total Visitors</CardTitle>
            <Users className="h-4 w-4 text-indigo-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{formatNumber(data.visitors.total)}</div>
            <div className="flex items-center space-x-1 text-xs mt-1">
              {getChangeIcon(data.visitors.change24h)}
              <span className={getChangeColor(data.visitors.change24h)}>
                {Math.abs(data.visitors.change24h)}%
              </span>
              <span className="text-gray-400">vs yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="youtube-card cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Page Views</CardTitle>
            <Eye className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{formatNumber(data.pageViews.total)}</div>
            <div className="flex items-center space-x-1 text-xs mt-1">
              {getChangeIcon(data.pageViews.change24h)}
              <span className={getChangeColor(data.pageViews.change24h)}>
                {Math.abs(data.pageViews.change24h)}%
              </span>
              <span className="text-gray-400">vs yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="youtube-card cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Avg. Session</CardTitle>
            <Timer className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{formatDuration(data.sessions.avgDuration)}</div>
            <div className="flex items-center space-x-1 text-xs mt-1">
              <Activity className="h-3 w-3 text-gray-400" />
              <span className="text-gray-400">{data.sessions.pagesPerSession} pages/session</span>
            </div>
          </CardContent>
        </Card>

        <Card className="youtube-card cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Bounce Rate</CardTitle>
            <MousePointer className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{data.sessions.bounceRate}%</div>
            <Progress value={data.sessions.bounceRate} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Real-time Data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="youtube-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <Zap className="h-5 w-5 text-green-400" />
              <span>Real-time Users</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-400 mb-4">{data.realTime.activeUsers}</div>
            <div className="space-y-2">
              <div className="text-sm text-gray-300 mb-2">Active Pages:</div>
              {data.realTime.topPages.map((page, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-gray-400 truncate">{page.page}</span>
                  <Badge variant="secondary">{page.users}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="youtube-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Organic Search</span>
                  <span className="text-sm text-white">{data.traffic.organic}%</span>
                </div>
                <Progress value={data.traffic.organic} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Direct</span>
                  <span className="text-sm text-white">{data.traffic.direct}%</span>
                </div>
                <Progress value={data.traffic.direct} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Referral</span>
                  <span className="text-sm text-white">{data.traffic.referral}%</span>
                </div>
                <Progress value={data.traffic.referral} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Social</span>
                  <span className="text-sm text-white">{data.traffic.social}%</span>
                </div>
                <Progress value={data.traffic.social} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Email</span>
                  <span className="text-sm text-white">{data.traffic.email}%</span>
                </div>
                <Progress value={data.traffic.email} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Paid Search</span>
                  <span className="text-sm text-white">{data.traffic.paid}%</span>
                </div>
                <Progress value={data.traffic.paid} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-gray-800 border-gray-700">
          <TabsTrigger value="overview" className="data-[state=active]:bg-indigo-600">Overview</TabsTrigger>
          <TabsTrigger value="audience" className="data-[state=active]:bg-indigo-600">Audience</TabsTrigger>
          <TabsTrigger value="pages" className="data-[state=active]:bg-indigo-600">Top Pages</TabsTrigger>
          <TabsTrigger value="technology" className="data-[state=active]:bg-indigo-600">Technology</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="youtube-card">
              <CardHeader>
                <CardTitle className="text-white">Visitors Over Time</CardTitle>
                <CardDescription className="text-gray-400">
                  Daily visitors for the past 30 days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data.dailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="date" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }} 
                    />
                    <Area type="monotone" dataKey="visitors" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="youtube-card">
              <CardHeader>
                <CardTitle className="text-white">Hourly Traffic</CardTitle>
                <CardDescription className="text-gray-400">
                  Traffic distribution throughout the day
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="hour" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }} 
                    />
                    <Bar dataKey="visitors" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="audience" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="youtube-card">
              <CardHeader>
                <CardTitle className="text-white">Top Countries</CardTitle>
                <CardDescription className="text-gray-400">
                  Visitors by country
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {data.countries.slice(0, 5).map((country, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-4 bg-gray-600 rounded-sm flex items-center justify-center text-xs">
                          {country.code}
                        </div>
                        <span className="text-sm text-white">{country.country}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-indigo-500 h-2 rounded-full"
                            style={{ width: `${country.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-300 w-12 text-right">
                          {formatNumber(country.visitors)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="youtube-card">
              <CardHeader>
                <CardTitle className="text-white">Device Types</CardTitle>
                <CardDescription className="text-gray-400">
                  Traffic by device category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Desktop', value: data.devices.desktop },
                        { name: 'Mobile', value: data.devices.mobile },
                        { name: 'Tablet', value: data.devices.tablet }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {deviceColors.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }} 
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pages" className="space-y-6">
          <Card className="youtube-card">
            <CardHeader>
              <CardTitle className="text-white">Top Pages</CardTitle>
              <CardDescription className="text-gray-400">
                Most visited pages on your website
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Page</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-300">Views</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-300">Unique Views</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-300">Avg. Time</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-300">Bounce Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.topPages.map((page, index) => (
                      <tr key={index} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                        <td className="py-3 px-4 text-sm text-white">{page.page}</td>
                        <td className="py-3 px-4 text-sm text-gray-300 text-right">{formatNumber(page.views)}</td>
                        <td className="py-3 px-4 text-sm text-gray-300 text-right">{formatNumber(page.uniqueViews)}</td>
                        <td className="py-3 px-4 text-sm text-gray-300 text-right">{page.avgTime}</td>
                        <td className="py-3 px-4 text-sm text-right">
                          <span className={`${page.bounceRate > 50 ? 'text-red-400' : 'text-green-400'}`}>
                            {page.bounceRate}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technology" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="youtube-card">
              <CardHeader>
                <CardTitle className="text-white">Browser Usage</CardTitle>
                <CardDescription className="text-gray-400">
                  Most popular browsers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {data.browsers.map((browser, index) => {
                    const IconComponent = browser.name === 'Chrome' ? Chrome : Globe
                    
                    return (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <IconComponent className="h-5 w-5 text-gray-400" />
                          <span className="text-sm text-white">{browser.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${browser.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-300 w-12 text-right">
                            {browser.percentage}%
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="youtube-card">
              <CardHeader>
                <CardTitle className="text-white">Performance Metrics</CardTitle>
                <CardDescription className="text-gray-400">
                  Key performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-300">Page Load Speed</span>
                      <span className="text-sm text-green-400">2.1s</span>
                    </div>
                    <Progress value={85} className="h-2" />
                    <span className="text-xs text-gray-400">85% faster than average</span>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-300">Core Web Vitals</span>
                      <span className="text-sm text-green-400">Good</span>
                    </div>
                    <Progress value={92} className="h-2" />
                    <span className="text-xs text-gray-400">92% of visits had good experience</span>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-300">SEO Score</span>
                      <span className="text-sm text-indigo-400">94/100</span>
                    </div>
                    <Progress value={94} className="h-2" />
                    <span className="text-xs text-gray-400">Excellent SEO optimization</span>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-300">Mobile Friendly</span>
                      <span className="text-sm text-green-400">98%</span>
                    </div>
                    <Progress value={98} className="h-2" />
                    <span className="text-xs text-gray-400">Mobile-optimized</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}