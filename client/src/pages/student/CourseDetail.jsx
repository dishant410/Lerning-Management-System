import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BadgeInfo, Lock, PlayCircle } from 'lucide-react';
import { Separator } from "@/components/ui/separator";
import ReactPlayer from 'react-player';
import React from 'react';
import { Button } from '@/components/ui/button';
import BuyCourseButton from '@/components/BuyCourseButton';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetCourseDetailWithStatusQuery } from '@/api/purchaseApi';

const CourseDetail = () => {

    const params = useParams();
    const courseId = params.courseId;
    const navigate = useNavigate();

    const { data, isLoading, isError } = useGetCourseDetailWithStatusQuery(courseId);

    if (isLoading) return <h1>Loading...</h1>;
    if (isError) return <h1>Failed to load course details</h1>;

    const { course, purchased } = data;

    const handleContinueCourse = () => {
        if (purchased) {
            navigate(`/course-progress/${courseId}`);
        }
    };

    return (
        <div className="mt-20 space-y-5">

            {/* Header Section */}
            <div className="bg-[#2D2F31] text-white">
                <div className="max-w-7xl mx-auto py-8 px-4 md:px-8 flex flex-col gap-2">
                    <h1 className="font-bold text-2xl md:text-3xl">{course?.courseTitle}</h1>
                    <p className="text-base md:text-lg">Course Sub-title</p>

                    <p>
                        Created By{" "}
                        <span className="text-[#C0C4FC] underline italic">
                            {course?.creator?.name}
                        </span>
                    </p>

                    <div className="flex items-center gap-2 text-sm">
                        <BadgeInfo size={16} />
                        <p>Last updated {course?.createdAt.split("T")[0]}</p>
                    </div>

                    <p>Students enrolled: {course?.enrolledStudents.length}</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto my-5 px-4 md:px-8 flex flex-col lg:flex-row justify-between gap-10">

                {/* LEFT SIDE */}
                <div className="w-full lg:w-1/2 space-y-5">
                    <h1 className="font-bold text-xl md:text-2xl">Description</h1>

                    <div
                        className="text-sm"
                        dangerouslySetInnerHTML={{ __html: course?.description }}
                    />

                    <Card>
                        <CardHeader>
                            <CardTitle>Course Content</CardTitle>
                            <CardDescription>
                                {course?.lectures.length} lectures
                            </CardDescription>
                        </CardHeader>

                        <CardContent>
                            {course.lectures.map((lecture, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center gap-3 text-sm py-1"
                                >
                                    <span>
                                        {purchased ? (
                                            <PlayCircle size={14} />
                                        ) : (
                                            <Lock size={14} />
                                        )}
                                    </span>
                                    <p>{lecture.lectureTitle}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* RIGHT SIDE */}
                <div className="w-full lg:w-1/3">
                    <Card>
                        <CardContent className="p-4 flex flex-col">
                            
                            {/* VIDEO PLAYER FIXED VERSION */}
                            <div className="w-full aspect-video mb-4 relative">
                                <ReactPlayer
                                    url={course?.lectures?.[0]?.videoUrl}
                                    controls
                                    width="100%"
                                    height="100%"
                                    style={{ position: "absolute", top: 0, left: 0 }}
                                />
                            </div>

                            <h1>Lecture title</h1>
                            <Separator className="my-2" />

                            <h1 className="text-lg md:text-xl font-semibold">
                                Course Price
                            </h1>
                        </CardContent>

                        <CardFooter className="flex justify-center p-4">
                            {purchased ? (
                                <Button onClick={handleContinueCourse} className="w-full">
                                    Continue Course
                                </Button>
                            ) : (
                                <BuyCourseButton courseId={courseId} />
                            )}
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
