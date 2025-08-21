import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Search, 
  Users, 
  UserPlus, 
  Shield, 
  Edit2, 
  Trash2,
  Eye,
  Mail,
  Phone,
  Calendar,
  Download
} from 'lucide-react';
import { User } from '@/types';
import { toast } from 'sonner';

const AdminUsers = () => {
  console.log('👥 AdminUsers rendering');

  // Mock users data with more realistic entries
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      email: 'rajesh.kumar@gmail.com',
      name: 'Rajesh Kumar',
      phone: '+91 9876543210',
      role: 'user',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      email: 'priya.nair@gmail.com',
      name: 'Priya Nair',
      phone: '+91 9876543211',
      role: 'user',
      createdAt: '2024-01-10T14:20:00Z'
    },
    {
      id: '3',
      email: 'admin@malabartyres.com',
      name: 'Admin User',
      phone: '+91 9876543200',
      role: 'admin',
      createdAt: '2024-01-01T09:00:00Z'
    },
    {
      id: '4',
      email: 'suresh.menon@gmail.com',
      name: 'Suresh Menon',
      phone: '+91 9876543212',
      role: 'user',
      createdAt: '2024-01-20T16:45:00Z'
    },
    {
      id: '5',
      email: 'anjali.pillai@gmail.com',
      name: 'Anjali Pillai',
      phone: '+91 9876543213',
      role: 'user',
      createdAt: '2024-01-18T11:30:00Z'
    },
    {
      id: '6',
      email: 'mohammed.ali@gmail.com',
      name: 'Mohammed Ali',
      phone: '+91 9876543214',
      role: 'user',
      createdAt: '2024-01-22T09:15:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (user.phone && user.phone.includes(searchTerm));
    const matchesRole = !roleFilter || user.role === roleFilter;
    
    return matchesSearch && matchesRole;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'email':
        return a.email.localeCompare(b.email);
      case 'role':
        return a.role.localeCompare(b.role);
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      default:
        return 0;
    }
  });

  const handleRoleUpdate = (userId: string, newRole: User['role']) => {
    console.log('🔄 Updating user role:', userId, 'to:', newRole);
    
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
    
    toast.success(`User role updated to ${newRole}`);
  };

  const handleDeleteUser = (userId: string) => {
    console.log('🗑️ Deleting user:', userId);
    
    const user = users.find(u => u.id === userId);
    if (user?.role === 'admin' && users.filter(u => u.role === 'admin').length === 1) {
      toast.error('Cannot delete the last admin user');
      return;
    }
    
    setUsers(prev => prev.filter(u => u.id !== userId));
    toast.success('User deleted successfully');
  };

  const handleExportUsers = () => {
    console.log('📊 Exporting users data');
    toast.success('Users data exported successfully');
  };

  const stats = {
    totalUsers: users.length,
    adminUsers: users.filter(u => u.role === 'admin').length,
    regularUsers: users.filter(u => u.role === 'user').length,
    newUsersThisMonth: users.filter(u => {
      const userDate = new Date(u.createdAt);
      const thisMonth = new Date();
      return userDate.getMonth() === thisMonth.getMonth() && 
             userDate.getFullYear() === thisMonth.getFullYear();
    }).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container-fluid py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              User Management
            </h1>
            <p className="text-muted-foreground text-lg">Manage customer accounts and permissions</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={handleExportUsers} className="backdrop-blur-sm bg-white/60 border-white/30 rounded-xl">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
              <UserPlus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="backdrop-blur-md bg-white/60 border-white/20 shadow-xl rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Total Users</p>
                  <p className="text-3xl font-bold">{stats.totalUsers}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/60 border-white/20 shadow-xl rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Admin Users</p>
                  <p className="text-3xl font-bold">{stats.adminUsers}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
                  <Shield className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/60 border-white/20 shadow-xl rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Regular Users</p>
                  <p className="text-3xl font-bold">{stats.regularUsers}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/60 border-white/20 shadow-xl rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">New This Month</p>
                  <p className="text-3xl font-bold">{stats.newUsersThisMonth}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-8 backdrop-blur-md bg-white/60 border-white/20 shadow-xl rounded-2xl">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users by name, email, or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/80 backdrop-blur-sm border-white/30 rounded-xl"
                  />
                </div>
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-48 bg-white/80 backdrop-blur-sm border-white/30 rounded-xl">
                  <SelectValue placeholder="All Roles" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-md bg-white/90">
                  <SelectItem value="">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 bg-white/80 backdrop-blur-sm border-white/30 rounded-xl">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-md bg-white/90">
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="role">Role</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <div className="space-y-4">
          {filteredUsers.map(user => (
            <Card key={user.id} className="backdrop-blur-md bg-white/60 border-white/20 shadow-xl rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-16 h-16 border-4 border-white/50 shadow-lg">
                      <AvatarFallback className="text-lg font-bold bg-gradient-to-br from-orange-500 to-red-500 text-white">
                        {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-xl">{user.name}</h3>
                        <Badge variant={user.role === 'admin' ? 'destructive' : 'default'} className="rounded-full">
                          {user.role === 'admin' ? (
                            <>
                              <Shield className="h-3 w-3 mr-1" />
                              Admin
                            </>
                          ) : (
                            'Customer'
                          )}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <span>{user.email}</span>
                        </div>
                        {user.phone && (
                          <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                            <Phone className="h-4 w-4" />
                            <span>{user.phone}</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Joined {new Date(user.createdAt).toLocaleDateString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    {/* Role Update */}
                    <Select
                      value={user.role}
                      onValueChange={(value) => handleRoleUpdate(user.id, value as User['role'])}
                    >
                      <SelectTrigger className="w-32 bg-white/80 backdrop-blur-sm border-white/30 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="backdrop-blur-md bg-white/90">
                        <SelectItem value="user">Customer</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Action Buttons */}
                    <Button variant="outline" size="sm" className="backdrop-blur-sm bg-white/40 border-white/30 rounded-xl">
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    
                    <Button variant="outline" size="sm" className="backdrop-blur-sm bg-white/40 border-white/30 rounded-xl">
                      <Edit2 className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => handleDeleteUser(user.id)}
                      disabled={user.role === 'admin' && stats.adminUsers === 1}
                      className="rounded-xl"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredUsers.length === 0 && (
            <div className="text-center py-16">
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No users found</h3>
              <p className="text-muted-foreground text-lg">
                {searchTerm || roleFilter 
                  ? 'Try adjusting your search or filters'
                  : 'No users have been registered yet'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;