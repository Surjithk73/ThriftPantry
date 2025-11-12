import React, { useState, useEffect } from 'react';
import { Database, CheckCircle, AlertCircle, Loader, Image, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { seedFirebaseData, checkSeedingStatus } from '../utils/seedFirebase';
import { updateRestaurantLogos } from '../utils/updateLogos';
import { toast } from 'react-toastify';

const SeedData: React.FC = () => {
  const navigate = useNavigate();
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedingStatus, setSeedingStatus] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(true);
  const [alreadySeeded, setAlreadySeeded] = useState(false);
  const [isUpdatingLogos, setIsUpdatingLogos] = useState(false);

  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    setIsChecking(true);
    try {
      const status = await checkSeedingStatus();
      setAlreadySeeded(status.isSeeded);
      if (status.isSeeded) {
        toast.info(`Database already contains ${status.brandCount} brands`);
      }
    } catch (error) {
      console.error('Error checking status:', error);
    } finally {
      setIsChecking(false);
    }
  };

  const handleSeed = async () => {
    if (alreadySeeded && !window.confirm('Database already contains data. Do you want to seed again? This may create duplicates.')) {
      return;
    }

    setIsSeeding(true);
    setSeedingStatus(null);
    
    try {
      toast.info('Starting database seeding... This may take a minute.');
      const results = await seedFirebaseData();
      setSeedingStatus(results);
      toast.success('Database seeded successfully!');
      setAlreadySeeded(true);
    } catch (error: any) {
      console.error('Seeding error:', error);
      toast.error(`Seeding failed: ${error.message}`);
      setSeedingStatus({ error: error.message });
    } finally {
      setIsSeeding(false);
    }
  };

  const handleUpdateLogos = async () => {
    setIsUpdatingLogos(true);
    try {
      toast.info('Updating restaurant logos...');
      const results = await updateRestaurantLogos();
      toast.success(`✅ Updated ${results.updated} restaurants with logos!`);
      if (results.skipped > 0) {
        toast.info(`⚠️ Skipped ${results.skipped} restaurants (no logo mapping)`);
      }
    } catch (error: any) {
      console.error('Logo update error:', error);
      toast.error(`Failed to update logos: ${error.message}`);
    } finally {
      setIsUpdatingLogos(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/login')}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Login
          </Button>
        </div>

        <Card variant="elevated" padding="lg">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Database className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Database Seeding</h1>
            <p className="text-gray-600">
              Populate Firebase with brand, branch, and menu data
            </p>
          </div>

          {isChecking ? (
            <div className="text-center py-8">
              <Loader className="h-8 w-8 text-primary-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Checking database status...</p>
            </div>
          ) : (
            <>
              {/* Status */}
              <div className="mb-8">
                <Card variant="outlined" padding="md" className={alreadySeeded ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}>
                  <div className="flex items-center gap-3">
                    {alreadySeeded ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : (
                      <AlertCircle className="h-6 w-6 text-yellow-600" />
                    )}
                    <div>
                      <p className={`font-semibold ${alreadySeeded ? 'text-green-900' : 'text-yellow-900'}`}>
                        {alreadySeeded ? 'Database Already Seeded' : 'Database Empty'}
                      </p>
                      <p className={`text-sm ${alreadySeeded ? 'text-green-700' : 'text-yellow-700'}`}>
                        {alreadySeeded 
                          ? 'The database already contains brand data. Seeding again may create duplicates.'
                          : 'No brand data found. Click the button below to seed the database.'}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Seeding Info */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">What will be created:</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card variant="outlined" padding="md">
                    <h3 className="font-semibold text-gray-900 mb-2">Brands</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Buhari Hotel (test2@gmail.com)</li>
                      <li>• Saravana Bhavan (test3@gmail.com)</li>
                    </ul>
                  </Card>
                  <Card variant="outlined" padding="md">
                    <h3 className="font-semibold text-gray-900 mb-2">Branches</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 3 branches per brand</li>
                      <li>• Total: 6 branches</li>
                      <li>• Located in Chennai</li>
                    </ul>
                  </Card>
                  <Card variant="outlined" padding="md">
                    <h3 className="font-semibold text-gray-900 mb-2">Menu Items</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 20 items per branch</li>
                      <li>• Total: 120 items</li>
                      <li>• All quantities set to 0</li>
                    </ul>
                  </Card>
                  <Card variant="outlined" padding="md">
                    <h3 className="font-semibold text-gray-900 mb-2">Credentials</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Password: password123</li>
                      <li>• Role: Business</li>
                      <li>• Ready to login</li>
                    </ul>
                  </Card>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleSeed}
                  disabled={isSeeding || isUpdatingLogos}
                  className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800"
                >
                  {isSeeding ? (
                    <>
                      <Loader className="h-5 w-5 mr-2 animate-spin" />
                      Seeding Database...
                    </>
                  ) : (
                    <>
                      <Database className="h-5 w-5 mr-2" />
                      {alreadySeeded ? 'Seed Again' : 'Seed Database'}
                    </>
                  )}
                </Button>
                
                {alreadySeeded && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleUpdateLogos}
                    disabled={isSeeding || isUpdatingLogos}
                    className="border-2 border-primary-600 text-primary-600 hover:bg-primary-50"
                  >
                    {isUpdatingLogos ? (
                      <>
                        <Loader className="h-5 w-5 mr-2 animate-spin" />
                        Updating Logos...
                      </>
                    ) : (
                      <>
                        <Image className="h-5 w-5 mr-2" />
                        Update Brand Logos
                      </>
                    )}
                  </Button>
                )}
              </div>

              {/* Results */}
              {seedingStatus && (
                <div className="mt-8">
                  <Card variant="outlined" padding="lg" className={seedingStatus.error ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}>
                    <h3 className={`text-lg font-bold mb-4 ${seedingStatus.error ? 'text-red-900' : 'text-green-900'}`}>
                      {seedingStatus.error ? 'Seeding Failed' : 'Seeding Results'}
                    </h3>
                    {seedingStatus.error ? (
                      <p className="text-red-700">{seedingStatus.error}</p>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-green-700 mb-1">Brands</p>
                          <p className="text-2xl font-bold text-green-900">{seedingStatus.brands}</p>
                        </div>
                        <div>
                          <p className="text-sm text-green-700 mb-1">Branches</p>
                          <p className="text-2xl font-bold text-green-900">{seedingStatus.branches}</p>
                        </div>
                        <div>
                          <p className="text-sm text-green-700 mb-1">Items</p>
                          <p className="text-2xl font-bold text-green-900">{seedingStatus.items}</p>
                        </div>
                        <div>
                          <p className="text-sm text-green-700 mb-1">Users</p>
                          <p className="text-2xl font-bold text-green-900">{seedingStatus.users}</p>
                        </div>
                      </div>
                    )}
                    {seedingStatus.errors && seedingStatus.errors.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm font-semibold text-yellow-900 mb-2">Warnings:</p>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          {seedingStatus.errors.map((err: string, idx: number) => (
                            <li key={idx}>• {err}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Card>
                </div>
              )}
            </>
          )}
        </Card>

        {/* Instructions */}
        <Card variant="outlined" padding="lg" className="mt-6 bg-blue-50 border-blue-200">
          <h3 className="text-lg font-bold text-blue-900 mb-3">📝 Next Steps</h3>
          <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
            <li>After seeding, go to the Login page</li>
            <li>Use credentials: test2@gmail.com / password123 (Buhari Hotel)</li>
            <li>Or use: test3@gmail.com / password123 (Saravana Bhavan)</li>
            <li>Access the Business Dashboard to manage branches</li>
            <li>Switch between branches using the dropdown in the header</li>
            <li>Add menu items and manage orders for each branch</li>
          </ol>
        </Card>
      </div>
    </div>
  );
};

export default SeedData;
